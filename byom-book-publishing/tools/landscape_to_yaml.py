"""Landscape pptx → YAML (full-slides mode).

Each source landscape slide that carries substantive teaching content is
rendered as a full-slide PNG and emitted as one `teaching_slide` block.
The downstream compactor packs ~2 landscape slides per US-Letter portrait
page. No per-problem prompt parsing, no figure crops, no character
filters — Peterson's own layout and numbering travel through as-is.

Usage:
    python3 landscape_to_yaml.py <landscape.pptx> <output.yaml> \
        --grade N --lesson L --title "Topic" [--asset-dir DIR]
"""
import re
import subprocess
import sys
from pathlib import Path

import yaml
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

DPI = 300
EMU_PER_INCH = 914400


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


def _safe_shape_type(shape):
    """Return shape.shape_type or None if python-pptx can't recognize it.
    Some Peterson landscape pptx files contain SmartArt / ActiveX /
    newer shape types that raise NotImplementedError on access."""
    try:
        return shape.shape_type
    except Exception:
        return None


def _is_template_chrome(text, title):
    """True if `text` is slide template chrome, not real teaching content."""
    s = text.strip().lstrip('…').strip()
    if len(s) < 80:
        return True
    if s == title or s.startswith(title + '\n') or s.startswith(title + ' '):
        return True
    if re.match(r'^(Lesson|Grade|Урок|Lesson \d+\b).{0,80}$', s, re.IGNORECASE):
        return True
    for chrome in ('Build Your Own Math', 'Our question to', 'Russian Math Tutors'):
        if s.startswith(chrome):
            return True
    if re.fullmatch(r'[\d]+([-.][\d]+)?', s):
        return True
    if '.' not in s and '?' not in s:
        return True
    return False


def _slide_has_substantive_content(slide, title):
    """True iff the slide carries real teaching content (not just title +
    chrome). A slide with any non-chrome text frame OR any 2"+ visual
    (picture/group/table) counts."""
    for sh in slide.shapes:
        if hasattr(sh, 'has_text_frame') and sh.has_text_frame:
            t = sh.text_frame.text.strip()
            if t and not _is_template_chrome(t, title):
                return True
    for sh in slide.shapes:
        st = _safe_shape_type(sh)
        if st in (MSO_SHAPE_TYPE.GROUP, MSO_SHAPE_TYPE.PICTURE, MSO_SHAPE_TYPE.TABLE):
            if sh.width >= 2 * EMU_PER_INCH and sh.height >= 2 * EMU_PER_INCH:
                return True
    return False


def _fix_blipfill_cell_tables(slide):
    """Peterson sometimes encodes a figure as a TABLE whose cells use
    <a:blipFill> to show slices of a pre-rendered table image via srcRect.
    LibreOffice doesn't honor srcRect on cell fills — it tiles the WHOLE
    image into every cell, producing a fractal rendering. Replace each
    such table with a plain <p:pic> at the table's bounding rect, using
    the referenced image (which IS the full rendered table)."""
    NS = {
        'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
        'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
        'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
        'mc': 'http://schemas.openxmlformats.org/markup-compatibility/2006',
    }
    from lxml import etree
    spTree = slide.shapes._spTree
    slide_part = slide.part
    to_replace = []
    for alt in list(spTree):
        if not alt.tag.endswith('}AlternateContent'):
            continue
        # Does Choice OR Fallback contain a tbl with tc-blipFill?
        tc_blips = alt.findall(
            './/{%(a)s}tbl//{%(a)s}tc//{%(a)s}blipFill' % NS)
        if not tc_blips:
            continue
        # Find r:embed on the first blip (all should point to the same image)
        blip = tc_blips[0].find('{%(a)s}blip' % NS)
        if blip is None:
            continue
        rId = blip.get('{%(r)s}embed' % NS)
        if not rId:
            continue
        # Find bounding rect via the graphicFrame's xfrm.
        gf = alt.find('.//{%(p)s}graphicFrame' % NS)
        if gf is None:
            continue
        xfrm = gf.find('{%(p)s}xfrm' % NS)
        if xfrm is None:
            continue
        off = xfrm.find('{%(a)s}off' % NS)
        ext = xfrm.find('{%(a)s}ext' % NS)
        if off is None or ext is None:
            continue
        x, y = off.get('x'), off.get('y')
        w, h = ext.get('cx'), ext.get('cy')
        to_replace.append((alt, rId, x, y, w, h))
    for alt, rId, x, y, w, h in to_replace:
        # Build a plain <p:pic> referencing the same image at the table bbox.
        pic_xml = (
            '<p:pic xmlns:p="%(p)s" xmlns:a="%(a)s" xmlns:r="%(r)s">'
            '<p:nvPicPr>'
            '<p:cNvPr id="999" name="TableFromBlip"/>'
            '<p:cNvPicPr/><p:nvPr/>'
            '</p:nvPicPr>'
            '<p:blipFill><a:blip r:embed="%(rid)s"/>'
            '<a:stretch><a:fillRect/></a:stretch></p:blipFill>'
            '<p:spPr>'
            '<a:xfrm><a:off x="%(x)s" y="%(y)s"/>'
            '<a:ext cx="%(w)s" cy="%(h)s"/></a:xfrm>'
            '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
            '</p:spPr>'
            '</p:pic>'
        ) % dict(p=NS['p'], a=NS['a'], r=NS['r'],
                 rid=rId, x=x, y=y, w=w, h=h)
        pic = etree.fromstring(pic_xml)
        alt.addnext(pic)
        spTree.remove(alt)


def _strip_peterson_chrome(slide, slide_w_emu, slide_h_emu):
    """Remove Peterson's own corner badges (top-right page number circle,
    top-left "G-L" lesson identifier) from the slide. These are small
    (<1.2in) shapes hugging the top-right or top-left corner — they're
    Peterson's internal chrome and we don't want them inside our output.

    Also removes TABLE graphicFrames whose cells use `<a:blipFill>` — these
    are Peterson's "answer-key overlay" tables (an image of the completed
    table tiled into each cell via srcRect). LibreOffice doesn't honor
    srcRect-cropped blipFill in table cells and renders the full image
    in every cell, producing a fractal/nested look. The underlying
    solid-fill table at the same position renders fine on its own."""
    sW = slide_w_emu / EMU_PER_INCH
    sH = slide_h_emu / EMU_PER_INCH
    to_del = []
    ns_a = 'http://schemas.openxmlformats.org/drawingml/2006/main'
    for sh in slide.shapes:
        try:
            x = sh.left / EMU_PER_INCH
            y = sh.top / EMU_PER_INCH
            w = sh.width / EMU_PER_INCH
            h = sh.height / EMU_PER_INCH
        except Exception:
            continue
        # Top-right page-number badge (dark circle with slide #).
        if (x + w > sW - 0.8) and (y < 0.8) and w < 1.2 and h < 1.2:
            to_del.append(sh); continue
        # Top-left lesson identifier placeholder ("4-34", "5-1", etc.).
        if x < 1.0 and y < 0.6 and w < 1.2 and h < 0.5:
            to_del.append(sh); continue
        # TABLE with blipFill cells → soffice fractal bug. Drop it.
        if sh.has_table:
            el = sh._element
            # Look for any <a:tc>...<a:blipFill>...</a:tc> inside the tbl.
            if el.findall('.//{%s}tc//{%s}blipFill' % (ns_a, ns_a)):
                to_del.append(sh); continue
    for sh in to_del:
        try:
            sp = sh._element
            sp.getparent().remove(sp)
        except Exception:
            pass


def _clean_layout_bg_images(pres_part, pres):
    """For every slide-layout that has a background image (`<p:bg><p:bgPr>
    <a:blipFill r:embed="...">`), find the referenced image file in the
    package and paint small white squares over its four corners to remove
    the Peterson hand/wave icon (which is baked into the layout background,
    not reachable via shape manipulation). Corner squares are kept small
    (5% of image width per side) so they sit INSIDE the decorative teal/
    green border frame and leave it intact."""
    from PIL import Image, ImageDraw
    import io
    ns = {'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
          'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
          'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
    cleaned_parts = set()
    for sm in pres.slide_masters:
        for sl in sm.slide_layouts:
            sl_part = sl.part
            blips = sl.element.findall('.//p:bg//a:blipFill/a:blip', ns)
            for blip in blips:
                rId = blip.get('{%s}embed' % ns['r'])
                if not rId:
                    continue
                try:
                    img_part = sl_part.related_part(rId)
                except Exception:
                    continue
                if img_part.partname in cleaned_parts:
                    continue
                try:
                    im = Image.open(io.BytesIO(img_part.blob)).convert('RGBA')
                except Exception:
                    continue
                W, H = im.size
                d = ImageDraw.Draw(im)
                # Corner square = 7% of width per side, inset 1% from each edge
                # so the outer decorative border frame is preserved.
                side = int(W * 0.07)
                inset = int(W * 0.012)
                # Four corners (icon can be in any; paint all to be safe)
                d.rectangle([inset, inset, inset + side, inset + side],
                            fill=(255, 255, 255, 255))
                d.rectangle([W - inset - side, inset, W - inset, inset + side],
                            fill=(255, 255, 255, 255))
                d.rectangle([inset, H - inset - side, inset + side, H - inset],
                            fill=(255, 255, 255, 255))
                d.rectangle([W - inset - side, H - inset - side,
                             W - inset, H - inset],
                            fill=(255, 255, 255, 255))
                buf = io.BytesIO()
                im.save(buf, format='PNG')
                img_part._blob = buf.getvalue()
                cleaned_parts.add(img_part.partname)


def _render_teaching_slides(pptx_path, scratch_dir, slide_indices):
    """Render the given source-slide indices as PNGs. Returns {slide_idx: png_path}."""
    import shutil
    if not slide_indices:
        return {}
    clean_pptx = scratch_dir / '_teach_clean.pptx'
    shutil.copy(pptx_path, clean_pptx)
    pres = Presentation(str(clean_pptx))
    sW_emu = pres.slide_width
    sH_emu = pres.slide_height
    keep = set(slide_indices)
    # Delete slides we don't need, highest-to-lowest to keep indices stable.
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
    # Strip Peterson's page-number badge from each kept slide, and replace
    # blipFill-cell tables (soffice fractal bug) with plain pictures.
    for s in pres.slides:
        _strip_peterson_chrome(s, sW_emu, sH_emu)
        _fix_blipfill_cell_tables(s)
    # Strip layout-level decorations (the 'icon_lr'/'icon_ll' layouts carry
    # a small Peterson hand-icon PICTURE at the bottom-right/left corner).
    sW = sW_emu / EMU_PER_INCH
    sH = sH_emu / EMU_PER_INCH
    for sm in pres.slide_masters:
        for sl in sm.slide_layouts:
            to_del = []
            for sh in sl.shapes:
                x = sh.left / EMU_PER_INCH
                y = sh.top / EMU_PER_INCH
                w = sh.width / EMU_PER_INCH
                h = sh.height / EMU_PER_INCH
                # Small shape in bottom-right OR bottom-left corner: Peterson
                # decoration icon. (TITLE/content placeholders are much larger
                # and never land in the extreme bottom corners.)
                if y + h > sH - 0.8 and w < 1.0 and h < 1.0:
                    to_del.append(sh)
            for sh in to_del:
                try:
                    sp = sh._element
                    sp.getparent().remove(sp)
                except Exception:
                    pass
    # Patch layout background images to white-out corner icons that are
    # baked into the layout bg image (unreachable via shape manipulation).
    _clean_layout_bg_images(pres.part, pres)
    pres.save(str(clean_pptx))
    out_pngs = _render_slides_to_png(clean_pptx, scratch_dir)
    kept_sorted = sorted(slide_indices)
    return {kept_sorted[i]: str(out_pngs[i])
            for i in range(min(len(kept_sorted), len(out_pngs)))}


def _collect_slide_text(slide):
    """Return all text on a slide (iterating nested groups)."""
    out = []
    def walk(shapes):
        for sh in shapes:
            try:
                if hasattr(sh, 'has_text_frame') and sh.has_text_frame:
                    t = sh.text_frame.text
                    if t:
                        out.append(t)
                if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
                    walk(sh.shapes)
                if hasattr(sh, 'has_table') and sh.has_table:
                    for row in sh.table.rows:
                        for cell in row.cells:
                            tt = cell.text_frame.text
                            if tt:
                                out.append(tt)
            except Exception:
                continue
    walk(slide.shapes)
    return "\n".join(out)


def _problem_numbers_on_slide(slide):
    """Scan a Peterson source slide for #N or № N problem numbers.
    Returns a sorted de-duplicated list of ints."""
    text = _collect_slide_text(slide)
    nums = set()
    # Matches `#12`, `# 12`, `№ 12`, `№12`, `*#12`, `12.` (bare problem-start
    # patterns appear less commonly). Standalone numbers aren't captured to
    # avoid grabbing math (e.g. "3 + 4 = 7").
    for m in re.finditer(r'[#№]\s*(\d{1,3})\b', text):
        nums.add(int(m.group(1)))
    return sorted(nums)


def _methodology_answers(methodology_pdf, methodology_lesson):
    """Load {problem_num: text} for one Урок from a Peterson methodology PDF
    via tools/methodology_to_answers.py (sibling module)."""
    sys.path.insert(0, str(Path(__file__).parent))
    from methodology_to_answers import extract as _extract
    data = _extract(str(methodology_pdf), int(methodology_lesson))
    return data.get('problems', {})


def extract(pptx_path, out_yaml_path, *, grade, lesson, title, asset_dir=None,
            methodology_pdf=None, methodology_lesson=None):
    """Main entry. Writes a YAML with one teaching_slide block per source
    slide that carries substantive content; copies each full-slide PNG
    into asset_dir."""
    import shutil as _shutil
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

    content_slides = [i for i, s in enumerate(pres.slides)
                      if _slide_has_substantive_content(s, title)]
    print(f'{len(content_slides)} content slide(s) of {len(pres.slides)} total')

    teach_scratch = scratch_dir / '_full_slides'
    teach_scratch.mkdir(parents=True, exist_ok=True)
    slide_png_by_idx = _render_teaching_slides(pptx_path, teach_scratch, content_slides)

    methodology = None
    if methodology_pdf and methodology_lesson:
        try:
            methodology = _methodology_answers(methodology_pdf, methodology_lesson)
            print(f'Loaded methodology: {len(methodology)} problems from '
                  f'{Path(methodology_pdf).name} / Урок {methodology_lesson}')
        except (Exception, SystemExit) as e:
            print(f'WARN: methodology load failed ({e}); continuing without.',
                  file=sys.stderr)
            methodology = None

    teaching_entries = []
    for i in content_slides:
        src = slide_png_by_idx.get(i)
        if not src:
            continue
        notes = ''
        try:
            if pres.slides[i].has_notes_slide:
                tf = pres.slides[i].notes_slide.notes_text_frame
                if tf is not None:
                    notes = tf.text.strip()
        except Exception:
            notes = ''
        hidden = (pres.slides[i].element.get('show') == '0')
        # Methodology attach: grab problem #s on this slide, look up each in
        # the methodology JSON, append as "— Peterson methodology (ru) —"
        # block to speaker notes. Russian text passes through as-is (English
        # translation is a downstream concern).
        if methodology:
            nums = _problem_numbers_on_slide(pres.slides[i])
            chunks = []
            for n in nums:
                txt = methodology.get(str(n))
                if txt:
                    chunks.append(f'#{n}: {txt}')
            if chunks:
                methodology_block = (
                    '— Peterson methodology (ru) —\n' + '\n\n'.join(chunks))
                notes = (notes + '\n\n' + methodology_block
                         if notes else methodology_block)
        dst = asset_dir / f'full_slide{i+1:02d}.png'
        _shutil.copy(src, dst)
        teaching_entries.append({
            'slide_idx': i,
            'image_path': str(dst),
            'teacher_notes': notes,
            'hidden': hidden,
        })

    yaml_doc = {
        'grade': grade,
        'lesson': lesson,
        'title': title,
        'source': f'Auto-extracted from landscape: {pptx_path.name} via landscape_to_yaml.py',
        'cover': {},
        'original_problems': [],
    }
    pages = []
    for j, we in enumerate(teaching_entries):
        block = {'type': 'teaching_slide', 'image': we['image_path']}
        if we.get('teacher_notes'):
            block['teacher_notes'] = we['teacher_notes']
            block['source_slide'] = we['slide_idx'] + 1
        if we.get('hidden'):
            block['hidden'] = True
        page = {'blocks': [block]}
        if j == 0:
            page['title'] = title
        pages.append(page)
    yaml_doc['page_plan'] = {'regular': pages, 'advanced': pages}

    with out_yaml_path.open('w') as f:
        yaml.safe_dump(yaml_doc, f, sort_keys=False, allow_unicode=True, width=120)
    print(f'\nWROTE {out_yaml_path} with {len(teaching_entries)} full slide(s)')
    for we in teaching_entries:
        print(f'  slide{we["slide_idx"]+1} → {Path(we["image_path"]).name}')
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
    ap.add_argument('--methodology-pdf',
                    help='Peterson methodology PDF. If supplied with '
                         '--methodology-lesson, per-problem Russian guidance '
                         'is appended to each output slide\'s speaker notes.')
    ap.add_argument('--methodology-lesson', type=int,
                    help='Peterson Урок number within the methodology PDF '
                         '(not necessarily equal to --lesson).')
    args = ap.parse_args()
    grade = args.grade
    try:
        grade = int(grade)
    except Exception:
        pass
    extract(args.pptx, args.out_yaml,
            grade=grade, lesson=args.lesson, title=args.title,
            asset_dir=args.asset_dir,
            methodology_pdf=args.methodology_pdf,
            methodology_lesson=args.methodology_lesson)
