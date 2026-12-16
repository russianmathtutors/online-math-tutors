"""Automated landscape pptx → YAML pipeline.

Reads a landscape pptx + outputs a YAML that the existing render_lesson.py pipeline
can consume. Zero manual mapping: figures are auto-paired to prompts by spatial
position (which prompt's y-range contains the figure).

Also strips text runs from inside shape groups before rasterizing, so baked-in
text (like "the flowers with a red line." inside a Peterson figure group)
doesn't appear in the extracted asset.

Usage:
    python3 landscape_to_yaml.py <landscape.pptx> <output.yaml>
"""
import copy
import io
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import yaml
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE
from PIL import Image

DPI = 300
EMU_PER_INCH = 914400

# Character-library pHash filter: any PICTURE whose perceptual hash matches
# a known decorative character/mascot (built via build_character_index.py)
# is skipped as a figure candidate. Threshold is Hamming distance; phash of
# hash_size=16 → 256-bit hash, ~8-10 Hamming is "same image, minor
# rendering differences" territory.
_PHASH_INDEX_PATH = Path(__file__).parent.parent / 'assets' / 'character_phash_index.json'
_PHASH_THRESHOLD = 10
_PHASH_INDEX = None  # lazy-loaded list of (phash_obj, names)


def _load_phash_index():
    global _PHASH_INDEX
    if _PHASH_INDEX is not None:
        return _PHASH_INDEX
    if not _PHASH_INDEX_PATH.exists():
        _PHASH_INDEX = []
        return _PHASH_INDEX
    try:
        import imagehash
    except ImportError:
        print('WARN: imagehash not installed; character filter disabled',
              file=sys.stderr)
        _PHASH_INDEX = []
        return _PHASH_INDEX
    raw = json.loads(_PHASH_INDEX_PATH.read_text())
    out = []
    for hex_hash, names in raw.items():
        try:
            out.append((imagehash.hex_to_hash(hex_hash), names))
        except Exception:
            continue
    _PHASH_INDEX = out
    return out


def _is_decorative_character(shape):
    """True if this PICTURE shape matches a known character-library mascot
    (within Hamming distance _PHASH_THRESHOLD). Returns False for any shape
    we can't image-hash (groups, tables, broken blobs)."""
    if _safe_shape_type(shape) != MSO_SHAPE_TYPE.PICTURE:
        return False
    index = _load_phash_index()
    if not index:
        return False
    try:
        import imagehash
        blob = shape.image.blob
        with Image.open(io.BytesIO(blob)) as im:
            h = imagehash.phash(im, hash_size=16)
    except Exception:
        return False
    for ref_hash, _names in index:
        if (h - ref_hash) <= _PHASH_THRESHOLD:
            return True
    return False


def _render_slides_to_png(pptx_path, scratch_dir):
    """Convert pptx → PDF → PNG per slide. Returns sorted list of PNG paths."""
    pdf_dir = scratch_dir / '_pdf'
    pdf_dir.mkdir(parents=True, exist_ok=True)
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf',
                    '--outdir', str(pdf_dir), str(pptx_path)],
                   check=True, capture_output=True)
    pdf = next(pdf_dir.glob('*.pdf'))
    subprocess.run(['pdftoppm', '-r', str(DPI), str(pdf),
                    str(scratch_dir / '_slide'), '-png'],
                   check=True, capture_output=True)
    return sorted(scratch_dir.glob('_slide-*.png'))


def _strip_text_runs(shape):
    """Recursively clear text content inside a shape (group or otherwise).
    Mutates the shape in place. Used so baked-in text labels don't appear in
    the rasterized figure.
    """
    try:
        if hasattr(shape, 'has_text_frame') and shape.has_text_frame:
            for para in shape.text_frame.paragraphs:
                for run in list(para.runs):
                    run.text = ''
    except Exception:
        pass
    try:
        if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
            for s in shape.shapes:
                _strip_text_runs(s)
    except Exception:
        pass


def _safe_shape_type(shape):
    """Return shape.shape_type or None if python-pptx can't recognize it.
    Some Peterson landscape pptx files contain SmartArt / ActiveX / newer
    shape types that raise NotImplementedError on access."""
    try:
        return shape.shape_type
    except Exception:
        return None


def _has_cyrillic(shape):
    try:
        if hasattr(shape, 'has_text_frame') and shape.has_text_frame:
            if any('Ѐ' <= c <= 'ӿ' for c in shape.text_frame.text):
                return True
    except Exception:
        pass
    if _safe_shape_type(shape) == MSO_SHAPE_TYPE.GROUP:
        try:
            return any(_has_cyrillic(s) for s in shape.shapes)
        except Exception:
            pass
    return False


def _parse_prompts(slide, slide_w_emu):
    """Return list of {num, text, y0, y_end, x0, x_end} dicts for "#N ..." shapes.

    Handles side-by-side prompts (two prompts on the same row) by computing an
    x-range per prompt: each prompt's x_end = next-sibling-prompt-at-same-y's
    x0 (or slide right edge).
    """
    prompts = []
    for shape in slide.shapes:
        if not (hasattr(shape, 'has_text_frame') and shape.has_text_frame):
            continue
        txt = shape.text_frame.text.strip()
        m = re.match(r'#\s*(\d+)\s+(.+)', txt, re.DOTALL)
        if m:
            # Normalize whitespace: multiple spaces/newlines → single space.
            clean_text = re.sub(r'\s+', ' ', m.group(2)).strip()
            prompts.append({
                'num': int(m.group(1)),
                'text': clean_text,
                'y0': shape.top,
                'x0': shape.left,
            })
    # Group prompts by rows. Two prompts are "same row" if their y0 is within
    # 0.5 inch of each other (EMU 457200).
    SAME_ROW_TOL = 457_200  # 0.5 inch
    prompts.sort(key=lambda p: (p['y0'], p['x0']))
    # Compute y_end: the next-row prompt's y0 (or slide bottom).
    rows = []
    cur_row = []
    last_y = None
    for p in prompts:
        if last_y is None or abs(p['y0'] - last_y) > SAME_ROW_TOL:
            if cur_row:
                rows.append(cur_row)
            cur_row = [p]
            last_y = p['y0']
        else:
            cur_row.append(p)
    if cur_row:
        rows.append(cur_row)
    # For each row, y_end = start of next row (or infinity)
    for i, row in enumerate(rows):
        y_end = rows[i+1][0]['y0'] if i+1 < len(rows) else 999_999_999
        row.sort(key=lambda p: p['x0'])
        for j, p in enumerate(row):
            p['y_end'] = y_end
            p['x_end'] = row[j+1]['x0'] if j+1 < len(row) else slide_w_emu
    # Give every prompt a back-reference to the full prompt list on this
    # slide so `_figures_for_prompt` can compute nearest-prompt assignment.
    for p in prompts:
        p['_all_prompts'] = prompts
    return prompts


def _figures_for_prompt(slide, prompt):
    """Return [(shape_idx, shape)] for figures within this prompt's y×x box.

    Includes GROUPs, PICTUREs, AND TABLEs (tables are the grid-cell figures
    Peterson uses for "continue the pattern" problems — they sit UNDER a
    GROUP overlay of the pattern marks).

    When a GROUP and a TABLE belong to the same problem, both are kept so
    the caller can compute a union bounding box.
    """
    picks = []
    # Build the list of ALL prompts' y0 positions so we can run a
    # "nearest prompt" assignment: a shape belongs to the prompt whose
    # text is closest VERTICALLY to the shape's center. Peterson slides
    # sometimes place the figure ABOVE the prompt text (not just below),
    # so the strict "shape.top >= prompt.y0" rule used to orphan those
    # figures. Nearest-prompt handles both layouts.
    all_prompt_ys = sorted(set(p.get('y0') for p in prompt.get('_all_prompts', [prompt]) if p.get('y0') is not None))
    my_y = prompt['y0']
    for j, shape in enumerate(slide.shapes):
        t = _safe_shape_type(shape)
        if t is None or t not in (MSO_SHAPE_TYPE.GROUP, MSO_SHAPE_TYPE.PICTURE, MSO_SHAPE_TYPE.TABLE):
            continue
        if _has_cyrillic(shape):
            continue
        if shape.width <= 0 or shape.height <= 0:
            continue
        if shape.width < 0.5 * EMU_PER_INCH and shape.height < 0.5 * EMU_PER_INCH:
            continue
        # Skip decorative characters (mascots from the author's character
        # library). They were added for landscape-presentation visual appeal
        # but are not problem content.
        if _is_decorative_character(shape):
            continue
        cx = shape.left + shape.width // 2
        if not (prompt['x0'] <= cx < prompt['x_end']):
            continue
        # Reading-order assignment: each figure belongs to the MOST RECENT
        # prompt ABOVE it (largest prompt.y0 that is <= shape.y_center).
        # If the figure is above ALL prompts, it belongs to the FIRST
        # prompt — this covers Peterson layouts that put the Q1 figure at
        # the top of the slide, above the Q1 prompt text.
        sh_cy = shape.top + shape.height // 2
        prompts_above = [py for py in all_prompt_ys if py <= sh_cy]
        if prompts_above:
            owning_y = max(prompts_above)
        else:
            owning_y = min(all_prompt_ys) if all_prompt_ys else my_y
        if owning_y == my_y:
            picks.append((j, shape))
    # Previously we dropped PICTUREs when GROUPs/TABLEs were present,
    # assuming the PICTUREs were decorative mascots. This failed in cases
    # like Peterson K/G1 "Look at the table" where the table IS a PICTURE
    # and the GROUP is a decorative sticky-note. The character-library
    # pHash filter (_is_decorative_character) already removes known
    # mascots, so we now keep everything that passed the other filters.
    return picks


def _trim_solid_border(arr, side, max_thickness_frac=0.08, color_var_tol=12):
    """Return the number of pixels to trim from `side` ('top'/'bottom'/'left'/'right')
    if that side is a thin uniform-color stripe (characteristic of a Peterson
    slide-master border or divider line that leaked into the crop). Returns 0
    when the edge is content, not a border."""
    import numpy as _np
    H, W = arr.shape[:2]
    max_t = int((H if side in ('top', 'bottom') else W) * max_thickness_frac)
    if max_t < 2:
        return 0
    if side == 'top':
        strip = arr[:max_t, :, :3]
    elif side == 'bottom':
        strip = arr[-max_t:, :, :3]
    elif side == 'left':
        strip = arr[:, :max_t, :3]
    else:  # right
        strip = arr[:, -max_t:, :3]
    # A border row/col is uniform across its long axis AND distinctly colored.
    axis = 1 if side in ('top', 'bottom') else 0
    row_var = strip.astype(_np.int16).std(axis=axis).sum(axis=-1)  # per thin-axis row
    # Rows with low variance ARE uniform (possibly border). But we also need
    # them to differ from the page background (top-left corner).
    bg = arr[0, 0, :3].astype(_np.int16)
    mean_rows = strip.astype(_np.int16).mean(axis=axis)  # [T, 3]
    bg_dist = _np.abs(mean_rows - bg).sum(axis=-1)
    is_border_row = (row_var < color_var_tol) & (bg_dist > 20)
    # Count contiguous border rows from the outer edge
    if side in ('top', 'left'):
        seq = is_border_row
    else:
        seq = is_border_row[::-1]
    trim = 0
    for v in seq:
        if v:
            trim += 1
        else:
            break
    return trim


def _autocrop_to_content(img, bg_tol=12, pad_px=8):
    """Tighten crop to visible (non-background) pixels.

    Two-pass:
    1. Trim solid-color borders (Peterson slide-master frames and divider
       lines that leaked into the crop).
    2. Trim surrounding whitespace to the actual visible content.

    `bg_tol` — any pixel within this L1 distance of the top-left corner's color
    is treated as background. `pad_px` — small padding kept around content.
    """
    import numpy as _np
    rgba = img.convert('RGBA')
    arr = _np.asarray(rgba)

    # Pass 1: trim solid-color borders on each side.
    H, W = arr.shape[:2]
    top_t = _trim_solid_border(arr, 'top')
    bot_t = _trim_solid_border(arr, 'bottom')
    left_t = _trim_solid_border(arr, 'left')
    right_t = _trim_solid_border(arr, 'right')
    if top_t or bot_t or left_t or right_t:
        y0 = top_t
        y1 = H - bot_t
        x0 = left_t
        x1 = W - right_t
        if y1 > y0 and x1 > x0:
            arr = arr[y0:y1, x0:x1]
            rgba = Image.fromarray(arr)
            H, W = arr.shape[:2]

    # Pass 2: trim whitespace to actual content.
    bg = arr[0, 0, :3]
    rgb = arr[..., :3].astype(_np.int16)
    alpha = arr[..., 3]
    diff = (abs(rgb[..., 0] - bg[0]) + abs(rgb[..., 1] - bg[1]) + abs(rgb[..., 2] - bg[2]))
    content = (diff > bg_tol) & (alpha > 20)
    row_counts = content.sum(axis=1)
    col_counts = content.sum(axis=0)
    row_thresh = max(3, int(W * 0.004))
    col_thresh = max(3, int(H * 0.004))
    rows = _np.where(row_counts > row_thresh)[0]
    cols = _np.where(col_counts > col_thresh)[0]
    if len(rows) == 0 or len(cols) == 0:
        return rgba
    y0, y1 = int(rows[0]), int(rows[-1]) + 1
    x0, x1 = int(cols[0]), int(cols[-1]) + 1
    y0 = max(0, y0 - pad_px); x0 = max(0, x0 - pad_px)
    y1 = min(H, y1 + pad_px); x1 = min(W, x1 + pad_px)
    return rgba.crop((x0, y0, x1, y1))


def _extract_asset(slide_png, shape, out_path, slide_w_emu, slide_h_emu, padding_frac=0.015):
    """Crop a region of the rendered slide PNG matching the shape's bounding box,
    then auto-tighten to actual visible content so empty text-box outlines or
    stray decorative shapes don't leave white rectangles around the figure."""
    img = Image.open(slide_png).convert('RGBA')
    W, H = img.size
    left_frac = shape.left / slide_w_emu
    top_frac = shape.top / slide_h_emu
    w_frac = shape.width / slide_w_emu
    h_frac = shape.height / slide_h_emu
    pad_x = int(w_frac * W * padding_frac)
    pad_y = int(h_frac * H * padding_frac)
    x0 = max(0, int(left_frac * W) - pad_x)
    y0 = max(0, int(top_frac * H) - pad_y)
    x1 = min(W, int((left_frac + w_frac) * W) + pad_x)
    y1 = min(H, int((top_frac + h_frac) * H) + pad_y)
    if x1 <= x0 or y1 <= y0:
        return False
    crop = img.crop((x0, y0, x1, y1))
    crop = _autocrop_to_content(crop)
    crop.save(out_path)
    return True


def _delete_shape(shape):
    """Remove a top-level shape from its slide."""
    sp = shape._element
    sp.getparent().remove(sp)


def _is_text_only_shape(shape):
    """True when the shape is a text frame container with no non-text content.
    These are prompt/header/decoration boxes — removing them prevents empty
    outline rectangles from appearing in the rendered figure crop.
    """
    if _safe_shape_type(shape) in (MSO_SHAPE_TYPE.PICTURE,
                                   MSO_SHAPE_TYPE.GROUP,
                                   MSO_SHAPE_TYPE.TABLE):
        return False
    try:
        if hasattr(shape, 'has_text_frame') and shape.has_text_frame:
            return True
    except Exception:
        pass
    return False


def _clean_text_render(pptx_path, scratch_dir, keep_shape_ordinals=None):
    """Produce a copy of pptx with text-only shapes DELETED (so their outline
    rectangles don't appear in the render) and text runs inside remaining
    GROUP/PICTURE/TABLE shapes stripped. Returns paths to cleaned slide PNGs.

    `keep_shape_ordinals` — optional dict {slide_idx: set_of_ordinals}. When set,
    only shapes whose zero-based ordinal within that slide is in the set are
    retained; everything else is deleted. Used to isolate a single problem's
    figure(s) per crop.
    """
    import shutil
    clean_pptx = scratch_dir / '_clean.pptx'
    shutil.copy(pptx_path, clean_pptx)
    pres = Presentation(str(clean_pptx))
    for si, slide in enumerate(pres.slides):
        to_delete = []
        for ordinal, shape in enumerate(slide.shapes):
            if keep_shape_ordinals is not None:
                keep_set = keep_shape_ordinals.get(si, set())
                if ordinal not in keep_set:
                    to_delete.append(shape)
                    continue
            if _is_text_only_shape(shape):
                to_delete.append(shape)
                continue
            # Delete tiny decorative PICTUREs (sun/cloud icons, mascots) —
            # same threshold as _figures_for_prompt skips them.
            if _safe_shape_type(shape) == MSO_SHAPE_TYPE.PICTURE and \
               shape.width < 0.5 * EMU_PER_INCH and shape.height < 0.5 * EMU_PER_INCH:
                to_delete.append(shape)
                continue
            # For GROUP/PICTURE/TABLE we keep but strip any baked-in text
            _strip_text_runs(shape)
        for shape in to_delete:
            _delete_shape(shape)
    pres.save(str(clean_pptx))
    return _render_slides_to_png(clean_pptx, scratch_dir)


def _is_template_chrome(text, title):
    """True if `text` is slide template chrome, not real teaching content.
    Keeps template boilerplate (title repeats, page numbers, byline) out of
    worked-example extraction."""
    s = text.strip().lstrip('…').strip()
    if len(s) < 80:
        return True
    # The lesson title appears on every slide as a header — not teaching content.
    if s == title or s.startswith(title + '\n') or s.startswith(title + ' '):
        return True
    # Title-slide text: "Lesson N <title>" / "Grade N" / "Урок N"
    if re.match(r'^(Lesson|Grade|Урок|Lesson \d+\b).{0,80}$', s, re.IGNORECASE):
        return True
    for chrome in ('Build Your Own Math', 'Our question to', 'Russian Math Tutors'):
        if s.startswith(chrome):
            return True
    # Pure page-number-ish patterns like "7-1" or "1"
    if re.fullmatch(r'[\d]+([-.][\d]+)?', s):
        return True
    # Require at least one sentence-ending punctuation — teaching bullets
    # without periods ("What doesn't change?") pass only if they are already
    # elevated to `headline` candidacy, not as body content.
    if '.' not in s and '?' not in s:
        return True
    return False


def _detect_bg_color(img):
    """Sample interior pixels (not corners, which may hit template borders)
    and return the most common color — the actual page background."""
    import numpy as _np
    from collections import Counter
    W, H = img.size
    # Sample a grid of points in the central 80% of the image.
    samples = []
    for fx in (0.2, 0.4, 0.5, 0.6, 0.8):
        for fy in (0.05, 0.2, 0.5, 0.8, 0.95):
            try:
                samples.append(img.getpixel((int(fx * W), int(fy * H)))[:3])
            except Exception:
                pass
    if not samples:
        return (255, 255, 255)
    return Counter(samples).most_common(1)[0][0]


def _shape_content_density(slide_png_path, shape, slide_w_emu, slide_h_emu):
    """Return a "content richness" score: the count of distinct 32-step
    color buckets in the shape's bbox region.

    Rationale: real problem figures (tables of objects, diagrams,
    patterns) use many distinct colors → high bucket count (50+).
    Peterson's decorative placeholders — empty writing-area rectangles
    (just white interior + one border color), sticky-note outlines
    (one uniform gray), etc. — use 1–3 distinct colors → low count.
    """
    import numpy as _np
    try:
        img = Image.open(slide_png_path).convert('RGBA')
    except Exception:
        return 1000.0
    W, H = img.size
    x0 = max(0, int((shape.left / slide_w_emu) * W))
    y0 = max(0, int((shape.top / slide_h_emu) * H))
    x1 = min(W, int(((shape.left + shape.width) / slide_w_emu) * W))
    y1 = min(H, int(((shape.top + shape.height) / slide_h_emu) * H))
    if x1 <= x0 or y1 <= y0:
        return 1000.0
    crop = _np.asarray(img.crop((x0, y0, x1, y1)))[..., :3]
    # Downsample for speed (large images → many pixels), then bucket
    stride = max(1, min(crop.shape[0] // 150, crop.shape[1] // 150))
    sampled = crop[::stride, ::stride] // 32 * 32
    # Count unique color buckets
    flat = sampled.reshape(-1, 3)
    unique_colors = _np.unique(flat, axis=0)
    return float(len(unique_colors))


def _render_teaching_slides(pptx_path, scratch_dir, slide_indices):
    """Render the given source-slide indices as clean PNGs (template chrome
    stripped, Russian text removed if any). Returns {slide_idx: png_path}."""
    import shutil
    if not slide_indices:
        return {}
    clean_pptx = scratch_dir / '_teach_clean.pptx'
    shutil.copy(pptx_path, clean_pptx)
    pres = Presentation(str(clean_pptx))
    keep = set(slide_indices)
    # Drop slides we don't need so pdftoppm numbering matches our indices.
    # We delete from highest to lowest to keep remaining indices stable.
    slides_xml = pres.slides._sldIdLst
    all_ids = list(slides_xml)
    for i in sorted(range(len(all_ids)), reverse=True):
        if i not in keep:
            sldId = all_ids[i]
            rId = sldId.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
            try:
                pres.part.drop_rel(rId)
            except Exception:
                pass
            slides_xml.remove(sldId)
    pres.save(str(clean_pptx))
    out_pngs = _render_slides_to_png(clean_pptx, scratch_dir)
    # Map back: the N remaining slides correspond to sorted(slide_indices).
    kept_sorted = sorted(slide_indices)
    return {kept_sorted[i]: str(out_pngs[i])
            for i in range(min(len(kept_sorted), len(out_pngs)))}


def _extract_worked_examples(pres, title):
    """Find Peterson's pre-numbered teaching slides and return a list of
    {slide_idx, headline, body} dicts — ONE entry per source slide that has
    substantive content.

    Walks every slide before the first `#N text` prompt. Each slide with
    substantive teaching content (not just template chrome / page numbers /
    titles) is kept. No text-overlap deduping — Peterson's build-up slides
    deliberately repeat the problem statement while adding a diagram,
    variable breakdown, equation setup, etc., and all of those visual
    progressions are the LESSON. We render each slide as its own PNG and
    emit it as a teaching_slide block.
    """
    first_problem_slide = None
    for i, slide in enumerate(pres.slides):
        for sh in slide.shapes:
            if hasattr(sh, 'has_text_frame') and sh.has_text_frame and \
                    re.match(r'#\s*\d+\s+.+', sh.text_frame.text.strip(), re.DOTALL):
                first_problem_slide = i
                break
        if first_problem_slide is not None:
            break
    if first_problem_slide is None:
        return []
    examples = []
    for i in range(first_problem_slide):
        slide = pres.slides[i]
        texts = []
        for sh in slide.shapes:
            if hasattr(sh, 'has_text_frame') and sh.has_text_frame:
                t = sh.text_frame.text.strip()
                if t and not _is_template_chrome(t, title):
                    texts.append(t)
        # Keep slides with substantive text OR substantive non-text shapes
        # (diagrams, pictures, tables). A slide that's purely a drawing is
        # still a teaching slide.
        has_text = bool(texts)
        def _is_substantive_visual(sh):
            try:
                st = sh.shape_type
            except (NotImplementedError, Exception):
                return False
            return (st in (MSO_SHAPE_TYPE.GROUP, MSO_SHAPE_TYPE.PICTURE,
                           MSO_SHAPE_TYPE.TABLE)
                    and sh.width >= 2 * EMU_PER_INCH
                    and sh.height >= 2 * EMU_PER_INCH)
        has_visuals = any(_is_substantive_visual(sh) for sh in slide.shapes)
        if not (has_text or has_visuals):
            continue
        body = max(texts, key=len) if texts else ''
        headline = ''
        for t in texts:
            if t is body:
                continue
            if 10 <= len(t) <= 100 and (t.endswith('?') or t.endswith(':')):
                headline = t
                break
        examples.append({
            'slide_idx': i,
            'headline': re.sub(r'\s+', ' ', headline).strip(),
            'body': re.sub(r'\s+', ' ', body).strip().lstrip('…').strip(),
        })
    return examples


def extract(pptx_path, out_yaml_path, *, grade, lesson, title,
            asset_dir=None, strip_text=True):
    """Main entry. Writes YAML + asset PNGs."""
    pptx_path = Path(pptx_path)
    out_yaml_path = Path(out_yaml_path)
    scratch_dir = Path('/tmp/byom_extract') / f'_landscape_{pptx_path.stem.replace(" ","_")}'
    scratch_dir.mkdir(parents=True, exist_ok=True)
    asset_dir = Path(asset_dir) if asset_dir else (scratch_dir / 'assets')
    asset_dir.mkdir(parents=True, exist_ok=True)

    pres = Presentation(str(pptx_path))
    sW = pres.slide_width
    sH = pres.slide_height
    print(f'Slide dims: {sW/EMU_PER_INCH:.2f}x{sH/EMU_PER_INCH:.2f} inches')

    # Pass 1: walk slides, parse prompts, decide figure picks per problem.
    # We use shape indices (within slide) so we can later restrict the clean
    # render to only those shapes.
    print(f'Resolving prompts ↔ figure picks...')
    per_problem_picks = []  # list of (slide_i, prompt, pick_indices, union_bbox_emu, notes)
    for i, slide in enumerate(pres.slides):
        prompts = _parse_prompts(slide, sW)
        if not prompts:
            continue
        # Pull slide-level speaker notes (teacher objectives + didactic games).
        notes = ''
        try:
            if slide.has_notes_slide:
                notes = slide.notes_slide.notes_text_frame.text.strip()
        except Exception:
            notes = ''
        for p in prompts:
            figs = _figures_for_prompt(slide, p)
            if not figs:
                per_problem_picks.append((i, p, [], None, notes, []))
                continue
            indices = {j for j, _ in figs}
            xs0 = min(s.left for _, s in figs)
            ys0 = min(s.top for _, s in figs)
            xs1 = max(s.left + s.width for _, s in figs)
            ys1 = max(s.top + s.height for _, s in figs)
            # Also remember the actual shape objects for a density pass later.
            per_problem_picks.append((i, p, indices, (xs0, ys0, xs1, ys1), notes, figs))

    # Pass 2: for each problem that has picks, render a clean copy of ONLY
    # that problem's figure shapes (strip text; delete every other shape),
    # then crop to the union bbox. This guarantees no stray decorations
    # (empty text boxes, mascots, sun/cloud icons that happen to overlap
    # the union bbox) show up in the asset.
    print(f'Rendering per-problem clean slides + extracting assets...')
    problems = []
    DENSITY_THRESHOLD = 20.0  # distinct 32-step color buckets; <20 = placeholder
    for slide_i, p, keep_idx, bbox, notes, figs in per_problem_picks:
        asset_paths = []
        if keep_idx and bbox:
            problem_scratch = scratch_dir / f'_pp_s{slide_i+1:02d}_n{p["num"]:02d}'
            problem_scratch.mkdir(parents=True, exist_ok=True)
            keep_map = {slide_i: set(keep_idx)}
            pp_pngs = _clean_text_render(pptx_path, problem_scratch,
                                         keep_shape_ordinals=keep_map)
            if slide_i < len(pp_pngs):
                # Density filter: measure each pick's bbox region in the
                # rendered slide. Peterson decorative writing-area GROUPs
                # (sticky-note outlines, green rounded rectangles for
                # student answers) render as mostly-empty crops. Drop them
                # and re-render so the union bbox tightens around real
                # content only.
                dense_figs = [(j, sh) for j, sh in figs
                              if _shape_content_density(pp_pngs[slide_i], sh, sW, sH)
                              >= DENSITY_THRESHOLD]
                if dense_figs and len(dense_figs) < len(figs):
                    keep_idx = {j for j, _ in dense_figs}
                    xs0 = min(s.left for _, s in dense_figs)
                    ys0 = min(s.top for _, s in dense_figs)
                    xs1 = max(s.left + s.width for _, s in dense_figs)
                    ys1 = max(s.top + s.height for _, s in dense_figs)
                    bbox = (xs0, ys0, xs1, ys1)
                    # Re-render with filtered picks
                    import shutil as _shutil
                    _shutil.rmtree(problem_scratch, ignore_errors=True)
                    problem_scratch.mkdir(parents=True, exist_ok=True)
                    keep_map = {slide_i: set(keep_idx)}
                    pp_pngs = _clean_text_render(pptx_path, problem_scratch,
                                                 keep_shape_ordinals=keep_map)
            if slide_i < len(pp_pngs):
                xs0, ys0, xs1, ys1 = bbox
                class _UnionShape:
                    left = xs0; top = ys0
                    width = xs1 - xs0; height = ys1 - ys0
                fname = f'slide{slide_i+1:02d}_p{p["num"]:02d}_union.png'
                out_path = asset_dir / fname
                if _extract_asset(pp_pngs[slide_i], _UnionShape,
                                  out_path, sW, sH):
                    asset_paths.append(str(out_path))
        problems.append({
            'num': p['num'],
            'slide': slide_i + 1,
            'prompt': p['text'],
            'assets': asset_paths,
            'teacher_notes': notes,
        })

    # Dedupe problems by num (if same #N appears on 2 slides, keep first)
    seen = set()
    uniq = []
    for prob in problems:
        if prob['num'] in seen:
            continue
        seen.add(prob['num'])
        uniq.append(prob)
    problems = sorted(uniq, key=lambda p: p['num'])

    # Pre-numbered Peterson teaching slides (worked examples, concept intro)
    worked_examples = _extract_worked_examples(pres, title)
    if worked_examples:
        print(f'Found {len(worked_examples)} worked-example slide(s) before #1')
        for we in worked_examples:
            print(f'  slide{we["slide_idx"]+1}: "{we["body"][:60]}..."')
        # Rasterize each worked-example SOURCE SLIDE (not just the text) so
        # Peterson's full step-by-step build — diagrams, variable breakdowns,
        # equation setup — is preserved.
        teach_dir = asset_dir.parent / f'{asset_dir.name}_teaching'
        teach_dir.mkdir(parents=True, exist_ok=True)
        teach_scratch = scratch_dir / '_teach'
        teach_scratch.mkdir(parents=True, exist_ok=True)
        slide_png_by_idx = _render_teaching_slides(
            pptx_path, teach_scratch,
            [we['slide_idx'] for we in worked_examples])
        import shutil as _shutil
        for we in worked_examples:
            src_png = slide_png_by_idx.get(we['slide_idx'])
            if not src_png:
                we['image_path'] = None
                continue
            dst = teach_dir / f'teaching_slide{we["slide_idx"]+1:02d}.png'
            _shutil.copy(src_png, dst)
            we['image_path'] = str(dst)

    # Write YAML
    yaml_doc = {
        'grade': grade,
        'lesson': lesson,
        'title': title,
        'source': f'Auto-extracted from landscape: {pptx_path.name} via landscape_to_yaml.py',
        'cover': {},
        'original_problems': [],
    }
    for prob in problems:
        entry = {
            'number': f'CW#{prob["num"]}',
            'section': 'classwork',
            'difficulty': 'core',
            'prompt': prob['prompt'],
        }
        if prob['assets']:
            if len(prob['assets']) == 1:
                entry['asset'] = prob['assets'][0]
            else:
                entry['asset'] = prob['assets']
        if prob.get('teacher_notes'):
            entry['teacher_notes'] = prob['teacher_notes']
            entry['source_slide'] = prob['slide']
        yaml_doc['original_problems'].append(entry)
    # Default page_plan: ONE problem per page_plan entry — compact_pages.py
    # will then repack into dense ~4-per-page layouts. If the landscape pptx
    # had pre-numbered teaching slides (concept intro, worked examples,
    # diagrams), emit each as its own `teaching_slide` block carrying the
    # full slide image. Peterson's "teach then practice" structure is
    # preserved: the teacher's visual build-up (not just the problem
    # statement) travels through to the student workbook.
    def _pages():
        out = []
        for j, we in enumerate(worked_examples):
            block = {'type': 'teaching_slide'}
            if we.get('image_path'):
                block['image'] = we['image_path']
            if we.get('body'):
                block['caption'] = we['body']
            page = {'blocks': [block]}
            if j == 0:
                page['title'] = title
            out.append(page)
        for i, p in enumerate(yaml_doc['original_problems']):
            page = {'blocks': [{'type': 'problem', 'from': p['number']}]}
            if i == 0 and not worked_examples:
                page['title'] = title
            out.append(page)
        return out
    yaml_doc['page_plan'] = {'regular': _pages(), 'advanced': _pages()}

    with out_yaml_path.open('w') as f:
        yaml.safe_dump(yaml_doc, f, sort_keys=False, allow_unicode=True, width=120)
    print(f'\nWROTE {out_yaml_path} with {len(problems)} problems')
    for prob in problems:
        n_assets = len(prob['assets'])
        print(f'  #{prob["num"]}: "{prob["prompt"][:50]}..." → {n_assets} asset(s)')
    return yaml_doc


if __name__ == '__main__':
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument('pptx')
    ap.add_argument('out_yaml')
    ap.add_argument('--grade', required=True)
    ap.add_argument('--lesson', type=int, required=True)
    ap.add_argument('--title', required=True)
    ap.add_argument('--asset-dir')
    ap.add_argument('--no-strip-text', action='store_true')
    args = ap.parse_args()
    grade = args.grade
    try:
        grade = int(grade)
    except Exception:
        pass
    extract(args.pptx, args.out_yaml,
            grade=grade, lesson=args.lesson, title=args.title,
            asset_dir=args.asset_dir,
            strip_text=not args.no_strip_text)
