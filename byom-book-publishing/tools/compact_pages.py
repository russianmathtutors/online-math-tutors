"""Re-pack each lesson's page_plan to target ~4 problems per page.

- Preserves page 1 (warmup + key_definition + first problem)
- Preserves homework_divider
- Preserves per-page titles on the FIRST page of each consolidated group; drops them on continuation pages
- Inserts hline separators between problems on the same page
- Big/dense problems (>= 6 sub-items OR challenge_star) can own their own page

Usage: python compact_pages.py lesson1.yaml [lesson2.yaml ...]
"""
import sys
import yaml
from pathlib import Path

# Must stay in sync with render_lesson.py
_INLINE_MAX_W = 6.60   # PAGE_WIDTH 7.10 − (prompt_x − PAGE_LEFT) = 7.10 − 0.50
_INLINE_MAX_H_BY_N = {1: 3.50, 2: 2.00, 3: 1.60}


def _measure_asset_height(asset_paths):
    """Return actual rendered height (inches) for a problem's inline images,
    using the same formula render_lesson.py uses. Falls back to None if we
    can't read the file."""
    if isinstance(asset_paths, str):
        asset_paths = [asset_paths]
    if not asset_paths:
        return None
    try:
        from PIL import Image
    except Exception:
        return None
    n = len(asset_paths)
    max_h = _INLINE_MAX_H_BY_N.get(n if n <= 3 else 3, 1.60)
    total_h = 0.0
    for p in asset_paths:
        try:
            with Image.open(p) as im:
                W, H = im.size
            aspect = W / H if H else 1.0
            if aspect >= _INLINE_MAX_W / max_h:
                final_h = _INLINE_MAX_W / aspect
            else:
                final_h = max_h
            total_h += final_h + 0.10  # inter-image gap (last gap over-counts by 0.10, fine)
        except Exception:
            total_h += max_h + 0.10
    return total_h

PAGE_WEIGHT_BUDGET = 4.2  # page holds ~4.2 slots; 1 slot ≈ 2.2" vertical.
# Budget math: usable y = 10.34" (footer hairline) − 1.00" (PAGE_TOP_Y) = 9.34" →
# 9.34 / 2.2 ≈ 4.24 slots. Budget 4.2 leaves a thin safety margin so the last
# problem's answer_line / grid can't poke into the footer.

def problem_weight(prob_entry, problems_by_number, level=None):
    """Estimate how many page-slots this problem actually takes.
    Returns 0 if `level` is set and the problem's difficulty would be
    filtered out of that book (easy in Advanced, hard in Regular)."""
    pid = prob_entry.get("from")
    p = problems_by_number.get(pid, {})
    diff = p.get("difficulty", "core")
    if level == "regular" and diff == "hard":
        return 0.0
    if level == "advanced" and diff == "easy":
        return 0.0
    subs = p.get("subs") or p.get("sub_items") or []
    prompt = p.get("prompt", "") or ""
    imgs = p.get("images") if isinstance(p.get("images"), list) else None
    n_imgs = len(imgs) if imgs else (1 if p.get("image") else 0)
    # New: also count the `asset:` field (clean-asset library entries).
    asset = p.get("asset")
    if asset:
        n_imgs += len(asset) if isinstance(asset, list) else 1
    n = len(subs)
    # Base weight: prompt + badge + top margin. Measured ~0.90" in practice
    # (badge 0.36" + text ~0.26" per line + bottom pad). 0.90 / 2.2 ≈ 0.41.
    # Was 0.7 historically which over-reserved space and forced extra pages.
    w = 0.42
    # Dynamic per-sub weight: long sub text wraps to 2+ lines → extra rows.
    # ~62 chars per line at font 11pt, column width 4.80".
    # List-style subs (must match the renderer's _LIST_RX) carry an extra
    # 0.90" multi-line answer box — reserve weight for it. Must stay in sync
    # with render_lesson.py::render_problem list-style branch.
    import re as _re
    _LIST_RX = _re.compile(
        r"\b(list all|list every|write down\s+(all|every|as many)|"
        r"as many\s+\w+\s+as|name them all|all\s+possible|"
        r"how many.*(ways|kinds|types|different numbers))\b",
        _re.IGNORECASE,
    )
    parent_text = prompt or ""
    for s in (subs or []):
        t = (s.get("text", "") or "") if isinstance(s, dict) else ""
        extra_lines = max(0, len(t) // 62)
        w += 0.15 + extra_lines * (0.26 / 2.2)
        if _LIST_RX.search(t + " " + parent_text):
            # list-style box: 0.90" + 0.12 pad → ~0.46 slot
            w += 1.02 / 2.2
    if len(prompt) > 300:
        w += 0.4
    if len(prompt) > 500:
        w += 0.4
    # Image weight. MEASURE the actual rendered height from the asset file(s)
    # using the same formula as render_lesson.py; weight = height / 2.2 slots.
    # Falls back to a legacy per-count estimate when the file can't be read.
    img_h = None
    if asset:
        img_h = _measure_asset_height(asset)
    if img_h is not None:
        w += img_h / 2.2
    else:
        if n_imgs == 1:
            w += 1.0  # legacy fallback: assume square at 3.5" / 2.2 ≈ 1.6; conservative 1.0
        elif n_imgs == 2:
            w += 1.3
        elif n_imgs >= 3:
            w += 1.8
    # Scratchpad grid takes real page space (student workspace, RSM-style).
    grid_h = p.get("scratch_grid_h")
    if grid_h:
        # 1 slot ≈ 2.2" vertical; add proportional weight for the grid.
        w += float(grid_h) / 2.2
    if p.get("decoder_grid"):
        # Decoder strip: label row (0.26") + slots (0.46") + numbers (0.28") + pad
        w += 1.10 / 2.2
    if p.get("answer_line"):
        # "Answer:" label + dashed blank → ~0.42" vertical
        w += 0.42 / 2.2
    if p.get("figure"):
        # Programmatic figure: max 2.0" bounding box
        w += 2.0 / 2.2
    return min(4.0, w)

def is_dense(prob_entry, problems_by_number):
    return problem_weight(prob_entry, problems_by_number) >= PAGE_WEIGHT_BUDGET - 0.5


def block_weight(block, problems_by_number, level=None):
    """Unified weight for any page block — currently `problem` or
    `key_definition`. Other block types (hline, etc.) have weight 0 and are
    carried along structurally."""
    t = block.get("type")
    if t == "problem":
        return problem_weight(block, problems_by_number, level=level)
    if t == "key_definition":
        # Match render_lesson.py::render_key_definition layout:
        #   add_rule_box: 0.56" (kicker+pad) + headline (0.34 or 0.60)
        #                 + body text height + 0.10 pad, then 0.14 gap.
        body = block.get("body", "") or ""
        headline = block.get("headline", "") or ""
        headline_h = 0.60 if len(headline) > 70 else 0.34
        # Approx body height: 11pt text at ~62 chars per line, 0.26"/line.
        n_lines = max(1, 1 + len(body) // 62)
        body_h = 0.26 * n_lines
        total_h = 0.56 + headline_h + body_h + 0.24
        return total_h / 2.2
    if t == "teaching_slide":
        # Peterson landscape slide is 13.33" × 7.50" → at PAGE_WIDTH (7.10")
        # the scaled height is 7.10 * 7.50 / 13.33 ≈ 4.00".
        # Capped at 5.00" in the renderer. Add 0.12" gap after.
        img_path = block.get("image")
        h = 4.00
        try:
            from PIL import Image
            if img_path:
                with Image.open(img_path) as im:
                    aw, ah = im.size
                aspect = aw / ah if ah else (13.33 / 7.50)
                # Match render_teaching_slide's MAX_W/MAX_H logic.
                MAX_W, MAX_H = 7.10, 5.00
                if aspect >= MAX_W / MAX_H:
                    h = MAX_W / aspect
                else:
                    h = MAX_H
        except Exception:
            pass
        return (h + 0.12) / 2.2
    return 0.0

def compact_level_plan(level_plan, problems_by_number, level=None):
    """Repack a single level's page_plan. `level` is 'regular' or 'advanced'."""
    new_plan = []
    # All content pages enter the packer. We no longer preserve "page 1" as
    # a fixed slot — that was leaving ~2 slots of free space on teaching-
    # slide / worked-example pages even when the next problem would fit.
    remaining = list(level_plan) if level_plan else []

    # Phase 2: collect content pages up to the homework_divider
    cw_content_pages = []
    hw_divider = None
    hw_content_pages = []
    found_divider = False
    for entry in remaining:
        if entry.get("type") == "homework_divider":
            hw_divider = entry
            found_divider = True
            continue
        if found_divider:
            hw_content_pages.append(entry)
        else:
            cw_content_pages.append(entry)

    def repack(content_pages):
        items = []
        for page in content_pages:
            page_title = page.get("title", "")
            # Include problem AND key_definition blocks; everything else
            # (hline, etc.) is structural separator and skipped here.
            packable = [b for b in page.get("blocks", [])
                        if b.get("type") in ("problem", "key_definition",
                                              "teaching_slide")]
            for i, pb in enumerate(packable):
                t = page_title if i == 0 else ""
                items.append((t, pb))

        # First filter out level-irrelevant problems (weight 0).
        live = []
        for title, pb in items:
            w = block_weight(pb, problems_by_number, level=level)
            if w > 0.0:
                live.append([title, pb, w, False])  # [title, block, weight, placed]

        repacked = []
        i = 0
        n = len(live)
        # The page-title bar eats ~0.8" of vertical (~0.36 slots). The budget
        # must subtract this when a title is set to avoid grid/image clipping
        # off the bottom edge.
        TITLE_WEIGHT = 0.4
        while i < n:
            if live[i][3]:
                i += 1; continue
            title_i, pb_i, w_i, _ = live[i]
            live[i][3] = True
            cur_page_blocks = [pb_i]
            cur_page_title = title_i
            cur_weight = w_i + (TITLE_WEIGHT if title_i else 0.0)
            # Hidden blocks (from Peterson hidden slides) must not share a
            # page with visible content — emit them alone.
            cur_hidden = bool(pb_i.get("hidden"))
            while not cur_hidden and cur_weight < PAGE_WEIGHT_BUDGET - 0.4:
                slack = PAGE_WEIGHT_BUDGET - cur_weight
                best_j = -1
                shrink_h = None
                # STRICT reading-order fit: look at the next un-placed block
                # ONLY. If it fits (optionally after image shrink), pack it.
                # If it doesn't, break — do NOT scan forward for smaller
                # blocks, which would scramble problem order.
                next_j = None
                for j in range(i + 1, n):
                    if not live[j][3]:
                        next_j = j
                        break
                if next_j is not None and live[next_j][1].get("hidden"):
                    # Next block is hidden → cannot share this page with it.
                    break
                if next_j is not None:
                    wj = live[next_j][2]
                    if wj <= slack:
                        best_j = next_j
                    else:
                        # Try shrink-to-fit on this one block only.
                        pb_cand = live[next_j][1]
                        p_cand = problems_by_number.get(pb_cand.get("from"), {})
                        asset = p_cand.get("asset")
                        if asset:
                            asset_h = _measure_asset_height(asset) or 0
                            if asset_h > 0:
                                overflow = wj - slack
                                # Shrink by up to 50% of asset height, never
                                # below 1.2" min visible size.
                                max_reduction_in = min(asset_h * 0.50,
                                                       asset_h - 1.2)
                                max_reduction_slots = max_reduction_in / 2.2
                                if 0 < overflow <= max_reduction_slots:
                                    new_h = asset_h - overflow * 2.2
                                    if new_h >= 1.0:
                                        best_j = next_j
                                        shrink_h = round(new_h, 2)
                if best_j < 0:
                    break
                title_j, pb_j, w_j, _ = live[best_j]
                live[best_j][3] = True
                # If this item brings a title (and the page had none yet),
                # charge the title weight now.
                if title_j and not cur_page_title:
                    cur_page_title = title_j
                    cur_weight += TITLE_WEIGHT
                # When shrink-to-fit was applied, tag the block with the
                # image-height cap. The renderer honors this via
                # `max_image_height` on the hydrated block.
                if shrink_h is not None:
                    pb_j = dict(pb_j)
                    pb_j["max_image_height"] = shrink_h
                    # Recompute weight with the shrunk image
                    w_j = slack
                cur_page_blocks.append({"type": "hline"})
                cur_page_blocks.append(pb_j)
                cur_weight += w_j
            page_out = {"title": cur_page_title, "blocks": cur_page_blocks}
            if cur_hidden:
                page_out["hidden"] = True
            repacked.append(page_out)
            i += 1
        return repacked

    cw_repacked = repack(cw_content_pages)
    new_plan.extend(cw_repacked)
    if hw_divider:
        new_plan.append(hw_divider)
    hw_repacked = repack(hw_content_pages)
    new_plan.extend(hw_repacked)
    return new_plan


def compact_yaml(path):
    with open(path) as f:
        data = yaml.safe_load(f)
    problems_by_number = {p["number"]: p for p in data.get("original_problems", [])}
    page_plan = data.get("page_plan", {})
    if "regular" in page_plan:
        before_r = len(page_plan["regular"])
        page_plan["regular"] = compact_level_plan(page_plan["regular"], problems_by_number, level="regular")
        after_r = len(page_plan["regular"])
    else:
        before_r = after_r = 0
    if "advanced" in page_plan:
        before_a = len(page_plan["advanced"])
        page_plan["advanced"] = compact_level_plan(page_plan["advanced"], problems_by_number, level="advanced")
        after_a = len(page_plan["advanced"])
    else:
        before_a = after_a = 0
    with open(path, "w") as f:
        yaml.safe_dump(data, f, sort_keys=False, allow_unicode=True, width=120)
    return before_r, after_r, before_a, after_a


if __name__ == "__main__":
    for p in sys.argv[1:]:
        path = Path(p)
        br, ar, ba, aa = compact_yaml(path)
        print(f"{path.name}: Regular {br}→{ar} pages, Advanced {ba}→{aa} pages")
