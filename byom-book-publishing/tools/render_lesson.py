#!/usr/bin/env python3
"""Render a completed lesson YAML into both Regular + Advanced pptx.

YAML schema (minimum viable):

    grade: 3
    lesson: 1
    title: "Introduction to Sets"
    source: "Grade 3_Lesson 1_Introduction_to_sets.pptx"
    cover:
      tagline: "Sets · Elements · Membership · Collections"
      extras: "Core concepts · Guided practice · Mental math & puzzles"
      objectives: |
        Introduce students to the concepts of a set...

    # Problems as they were extracted from the source (reference data).
    # Each problem has a unique `number` (e.g. "CW#1", "HW#5") that the
    # page_plan references.
    original_problems:
      - number: "CW#1"
        section: classwork
        difficulty: core      # core | easy | hard
        prompt: "Write a collective name for each group of objects:"
        subs:
          - { label: a, text: "Stamps on a page",  answer: "stamps" }
          - { label: b, text: "Pencils in a jar",  answer: "pencils" }
        answer_notes: "..."
        images: []

    # Page plan filled in by review step. Blocks reference problems by number.
    page_plan:
      regular:
        - page: 1
          title: "Introduction to Sets"
          blocks:
            - { type: warmup, text: "Name a group of things you can put together." }
            - { type: key_definition,
                kicker: "KEY DEFINITION · WHAT IS A SET?",
                headline: "A set is a collection of things grouped by a shared trait.",
                body: "We can talk about a set of pencils, a set of birds, …" }
            - { type: problem, from: "CW#1", renumber: 1, scratch_grid_h: 1.28 }
            - { type: hline }
            - { type: problem, from: "CW#2", renumber: 2 }
        - page: 2
          title: "Elements of a Set"
          blocks: [ ... ]
        - type: homework_divider        # page-break with HOMEWORK title bar
        - page: 5
          title: ""                      # no page title; hw lessons continue
          blocks:
            - { type: problem, from: "HW#5", renumber: 10 }
            ...
      advanced:
        - page: 1
          ...

Usage:
    python render_lesson.py <lesson.yaml> [output_dir]
"""
from __future__ import annotations
import os, sys, math, yaml
from dataclasses import dataclass, field
from pathlib import Path

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

from byom_helpers import (
    REG, ADV, FONT_HEADING, FONT_BODY, FONT_MATH,
    rm_all_slides, layout_by_name,
    add_rect, add_oval, add_hline, add_text, add_rich,
    add_dashed_blank, add_qbadge, add_sub_badge, add_rule_box,
    add_warmup_bar, add_grid,
    set_notes, build_cover, add_page_chrome, footer_for,
)


# ----- block layout + height estimates ---------------------------------

PAGE_TOP_Y      = 1.00    # start-of-content (below chrome)
PAGE_BOTTOM_Y   = 10.25   # above footer
PAGE_WIDTH      = 7.10
PAGE_LEFT       = 0.65


def est_text_height(text: str, pt: float, width_in: float, bold=False) -> float:
    """Estimate the rendered height of a text block in inches.
    pt is the font size in points; width_in is the text-box width."""
    # Characters per inch at the given pt, bold adds ~15% width
    cpi = (72.0 / pt) * (1.6 if bold else 1.75)
    chars_per_line = max(10, int(width_in * cpi))
    lines = max(1, math.ceil(len(text) / chars_per_line))
    line_height_in = pt / 72.0 * 1.25
    return lines * line_height_in + 0.08  # small vertical padding


def est_block_height(block: dict, level_palette) -> float:
    """Predict a block's height in inches so the stacker can decide page flow."""
    kind = block["type"]
    if kind == "title":
        return 0.54
    if kind == "warmup":
        return 0.44
    if kind == "key_definition":
        headline_h = 0.34
        if len(block.get("headline", "")) > 70:
            headline_h = 0.60
        body = block.get("body", "")
        body_h = est_text_height(body, 11.0, PAGE_WIDTH - 0.44)
        total = 0.56 + headline_h + body_h + 0.14
        if block.get("image"):
            total += 1.55 + 0.14  # inline illustration under definition box
        return total
    if kind == "hline":
        return 0.20
    if kind == "homework_divider":
        return 99.0  # forces a page break; handled specially
    if kind == "problem":
        prompt = block.get("_prompt", "")
        h = 0.36  # badge row
        h += est_text_height(prompt, 11.5, PAGE_WIDTH - 0.50)
        subs = block.get("_subs") or []
        if subs:
            # Dynamic row height for long/wrapping sub text (L1 found overlap).
            row_total = 0.0
            for s in subs:
                t = (s.get("text", "") or "")
                n_lines = max(1, 1 + (len(t) // 62))
                row_total += 0.42 if n_lines == 1 else 0.42 + 0.26 * (n_lines - 1)
            h += row_total + 0.10
        if block.get("scratch_grid_h"):
            h += 0.22 + block["scratch_grid_h"] + 0.14
        if block.get("decoder_grid"):
            h += 0.26 + 0.46 + 0.28 + 0.10
        if block.get("figure"):
            h += 2.00  # reserve for programmatic figure (bounding box max_h)
        if block.get("answer_line"):
            h += 0.42
        return h + 0.18
    if kind == "picture":
        return block.get("height", 1.5) + 0.2
    return 0.4


def hydrate_block(block: dict, problems_by_number: dict):
    """Populate transient fields on a block from the problem lookup."""
    if block["type"] == "problem":
        pnum = block["from"]
        prob = problems_by_number.get(pnum)
        if prob is None:
            raise ValueError(f"page_plan references unknown problem: {pnum}")
        block["_prompt"] = prob.get("prompt", "")
        block["_subs"]   = prob.get("subs", [])
        block["_images"] = prob.get("images", [])
        block["_image"]  = prob.get("image")   # single right-side problem image
        # New: `asset:` field for clean-asset library entries (post-redesign).
        # Can be a single path or list. Rendered the same as `_images` (inline below prompt).
        asset = prob.get("asset")
        if asset:
            if isinstance(asset, str):
                block["_images"] = list(block["_images"]) + [asset]
            elif isinstance(asset, list):
                block["_images"] = list(block["_images"]) + asset
        block["_notes"]  = prob.get("answer_notes", "")
        block["_teacher_notes"] = prob.get("teacher_notes", "")
        block["_source_slide"] = prob.get("source_slide")
        block["_number"] = prob.get("number", pnum)
        block["_section"] = prob.get("section", "classwork")
        block["_difficulty"] = prob.get("difficulty", "easy")
        block["_challenge_star"] = prob.get("challenge_star", False)
        # Carry workspace controls from the problem definition onto the
        # page_plan block so the renderer draws a grid / answer line.
        if prob.get("scratch_grid_h") and "scratch_grid_h" not in block:
            block["scratch_grid_h"] = prob.get("scratch_grid_h")
        if prob.get("answer_line") and "answer_line" not in block:
            block["answer_line"] = True
        if prob.get("decoder_grid") and "decoder_grid" not in block:
            block["decoder_grid"] = prob.get("decoder_grid")
        if prob.get("figure") and "figure" not in block:
            block["figure"] = prob.get("figure")
    return block


# ----- block renderers --------------------------------------------------

def render_warmup(slide, palette, y, block):
    add_warmup_bar(slide, PAGE_LEFT, y, PAGE_WIDTH, block["text"], palette)
    return y + 0.44


def render_key_definition(slide, palette, y, block):
    kicker = block.get("kicker", "KEY DEFINITION")
    headline = block.get("headline", "")
    body = block.get("body", "")
    headline_h = 0.60 if len(headline) > 70 else 0.34
    body_h = est_text_height(body, 11.0, PAGE_WIDTH - 0.44)
    total_h = 0.56 + headline_h + body_h + 0.10
    # Build body runs — one paragraph of plain text in the ink color
    runs = [[{"text": body, "size": 11, "color": palette["ink"]}]]
    add_rule_box(slide, PAGE_LEFT, y, PAGE_WIDTH, total_h,
                 kicker, headline, runs, palette, headline_h=headline_h)
    y_after = y + total_h + 0.14
    # Optional illustration below the definition box.
    image_path = block.get("image")
    if image_path:
        img_file = Path(image_path) if Path(image_path).is_absolute() else Path("/tmp/byom_extract") / image_path
        if img_file.exists():
            INLINE_MAX_W = 6.50
            INLINE_MAX_H = 1.55
            emu_per_inch = 914400
            try:
                tmp = slide.shapes.add_picture(str(img_file),
                                               Inches(PAGE_LEFT), Inches(y_after))
                aspect = tmp.width / tmp.height if tmp.height else 1.0
                if aspect >= INLINE_MAX_W / INLINE_MAX_H:
                    final_w = INLINE_MAX_W
                    final_h = INLINE_MAX_W / aspect
                else:
                    final_h = INLINE_MAX_H
                    final_w = INLINE_MAX_H * aspect
                tmp.width = int(final_w * emu_per_inch)
                tmp.height = int(final_h * emu_per_inch)
                # center horizontally within content width
                tmp.left = int((PAGE_LEFT + (PAGE_WIDTH - final_w) / 2) * emu_per_inch)
                tmp.top = int(y_after * emu_per_inch)
                y_after = y_after + final_h + 0.12
            except Exception as e:
                print(f"WARN: key_definition image {img_file} failed: {e}", file=sys.stderr)
        else:
            print(f"WARN: key_definition image not found {img_file}", file=sys.stderr)
    return y_after


def render_teaching_slide(slide, palette, y, block):
    """Place a full Peterson teaching slide (rendered as a landscape PNG) at
    the current y, scaled to the content width. Peterson uses these slides
    as the lesson itself — the teacher's visual build-up of the concept —
    so we preserve them as-is rather than cherry-picking text out of them.
    An optional caption prints under the image.
    """
    image_path = block.get("image")
    if not image_path:
        return y
    img_file = Path(image_path) if Path(image_path).is_absolute() \
        else Path("/tmp/byom_extract") / image_path
    if not img_file.exists():
        print(f"WARN: teaching_slide image not found {img_file}", file=sys.stderr)
        return y
    MAX_W = PAGE_WIDTH   # inside content margins
    MAX_H = 5.00         # don't let a single slide eat the whole page
    emu_per_inch = 914400
    try:
        tmp = slide.shapes.add_picture(str(img_file),
                                       Inches(PAGE_LEFT), Inches(y))
        aspect = tmp.width / tmp.height if tmp.height else 1.0
        if aspect >= MAX_W / MAX_H:
            final_w = MAX_W
            final_h = MAX_W / aspect
        else:
            final_h = MAX_H
            final_w = MAX_H * aspect
        tmp.width = int(final_w * emu_per_inch)
        tmp.height = int(final_h * emu_per_inch)
        tmp.left = int((PAGE_LEFT + (PAGE_WIDTH - final_w) / 2) * emu_per_inch)
        tmp.top = int(y * emu_per_inch)
        y_after = y + final_h + 0.12
    except Exception as e:
        print(f"WARN: teaching_slide {img_file} failed: {e}", file=sys.stderr)
        return y
    return y_after


def render_illustration(slide, palette, y, block):
    """Small inline character/accent image, centered horizontally, used as a decorative
    separator between problems (RSM-style)."""
    path = block.get("path")
    if not path:
        return y
    deco_path = Path(path) if Path(path).is_absolute() else Path("/tmp/byom_extract") / path
    if not deco_path.exists():
        print(f"WARN: illustration not found {deco_path}", file=sys.stderr)
        return y
    img_h = block.get("height", 0.55)
    # Center horizontally on an 8.5" page (approx)
    center_x = 4.25
    try:
        pic = slide.shapes.add_picture(str(deco_path),
                                       Inches(center_x - 0.5), Inches(y + 0.04),
                                       height=Inches(img_h))
        # python-pptx preserves aspect ratio when only height is given; recenter now
        try:
            pic.left = Inches(center_x) - (pic.width // 2)
        except Exception:
            pass
    except Exception as e:
        print(f"WARN: couldn't place illustration {deco_path}: {e}", file=sys.stderr)
        return y
    return y + img_h + 0.15


def render_hline(slide, palette, y, block):
    add_hline(slide, PAGE_LEFT, y + 0.08, PAGE_WIDTH, palette["hairline"])
    return y + 0.20


# Character selection: match the character to what the problem actually
# mentions. Animal keyword → that animal. Person keyword → kid face.
# Nothing in the prompt matches → no character (don't drop random animals
# onto problems that don't talk about them).
import re as _char_re
# Keyword → character map (first match wins). Keep SPECIFIC matches BEFORE
# generic ones so "bird" doesn't win over "owl".
_ANIMAL_MAP = [
    (_char_re.compile(r"\b(cat|cats|kitten|kitty)\b", _char_re.IGNORECASE), "cat"),
    (_char_re.compile(r"\b(dog|dogs|puppy|puppies)\b", _char_re.IGNORECASE), "dog"),
    (_char_re.compile(r"\b(rabbit|rabbits|bunny|bunnies|hare)\b", _char_re.IGNORECASE), "rabbit"),
    (_char_re.compile(r"\b(bee|bees|honeybee|wasp)\b", _char_re.IGNORECASE), "bee"),
    (_char_re.compile(r"\b(fox|foxes)\b", _char_re.IGNORECASE), "fox"),
    (_char_re.compile(r"\b(owl|owls)\b", _char_re.IGNORECASE), "owl"),
    (_char_re.compile(r"\b(bird|birds|sparrow|crow|chick|rooster|hen|duck|duckling|swan|parrot|pigeon|eagle|hawk)\b", _char_re.IGNORECASE), "bird"),
    (_char_re.compile(r"\b(turtle|turtles|tortoise)\b", _char_re.IGNORECASE), "turtle"),
    (_char_re.compile(r"\b(squirrel|squirrels)\b", _char_re.IGNORECASE), "squirrel"),
    (_char_re.compile(r"\b(mouse|mice|rat|rats)\b", _char_re.IGNORECASE), "mouse"),
    (_char_re.compile(r"\b(frog|frogs|toad)\b", _char_re.IGNORECASE), "frog"),
    (_char_re.compile(r"\b(fish|fishes|goldfish|shark|whale|dolphin)\b", _char_re.IGNORECASE), "fish"),
    (_char_re.compile(r"\b(ladybug|ladybird)\b", _char_re.IGNORECASE), "ladybug"),
    (_char_re.compile(r"\b(spider|spiders)\b", _char_re.IGNORECASE), "spider"),
    (_char_re.compile(r"\b(ant|ants|beetle|caterpillar)\b", _char_re.IGNORECASE), "ant"),
    (_char_re.compile(r"\b(butterfly|butterflies|moth)\b", _char_re.IGNORECASE), "butterfly"),
    (_char_re.compile(r"\b(bear|bears|cub|cubs)\b", _char_re.IGNORECASE), "bear"),
    (_char_re.compile(r"\b(horse|horses|pony|ponies|foal)\b", _char_re.IGNORECASE), "horse"),
    (_char_re.compile(r"\b(monkey|monkeys|ape|gorilla)\b", _char_re.IGNORECASE), "monkey"),
    (_char_re.compile(r"\b(snake|snakes|lizard|crocodile|alligator)\b", _char_re.IGNORECASE), "snake"),
]
# People keyword → character (profession-specific wins over generic man/woman/kid).
_PEOPLE_MAP = [
    (_char_re.compile(r"\b(baker|chef|cook|cooks)\b", _char_re.IGNORECASE), "chef"),
    (_char_re.compile(r"\b(farmer|farmers|gardener|shepherd|beekeeper)\b", _char_re.IGNORECASE), "farmer"),
    (_char_re.compile(r"\b(teacher|teachers|professor|tutor)\b", _char_re.IGNORECASE), "teacher"),
    (_char_re.compile(r"\b(builder|carpenter|painter|mason|plumber|engineer|construction)\b", _char_re.IGNORECASE), "builder"),
    (_char_re.compile(r"\b(driver|drivers|pilot|sailor|captain|conductor)\b", _char_re.IGNORECASE), "driver"),
    (_char_re.compile(r"\b(artist|artists|dancer|singer|writer|musician|painter)\b", _char_re.IGNORECASE), "artist"),
    (_char_re.compile(r"\b(mother|mom|mommy|grandma|grandmother|aunt|sister|woman|lady|daughter|girl|she)\b", _char_re.IGNORECASE), "woman"),
    (_char_re.compile(r"\b(father|dad|daddy|grandpa|grandfather|uncle|brother|man|gentleman|son|boy)\b", _char_re.IGNORECASE), "man"),
    (_char_re.compile(r"\b(kid|child|children|teen|student|baby|friend|neighbor|classmate|"
                      r"Helen|Molly|Taylor|Mia|Natalie|Danny|Victor|Peter|Katie|Olivia|Michael|Alex|Sophie|Caleb|Ian|Jerry|Andrew|Sam|Paul|Brian|Irene|Lily|Ellen|Jane|Eugene|Ethan|Nicholas|Mary|Patrick|Anna|Kate|Nick|Fenn|Fenella|Kostya|Clara|Nutka|Paul|Milo|Mira|Nikita|Ollie|Coco|Sniffles|Fedya)"
                      r"\b", _char_re.IGNORECASE), "kid"),
]


_FALLBACK_ROSTER = ["cat", "owl", "bee", "rabbit", "fox", "turtle",
                    "squirrel", "ladybug", "frog", "mouse", "butterfly", "fish"]


def _pick_character_for(prompt_text: str, problem_number: str = ""):
    """Return character name. Priority:
      1. Specific animal keyword → that animal.
      2. Specific profession keyword → that profession.
      3. Generic person keyword → man/woman/kid.
      4. Fallback → hash-based friendly animal mascot."""
    if prompt_text:
        for rx, name in _ANIMAL_MAP:
            if rx.search(prompt_text):
                return name
        for rx, name in _PEOPLE_MAP:
            if rx.search(prompt_text):
                return name
    key = problem_number or prompt_text or ""
    h = sum(ord(c) for c in key)
    return _FALLBACK_ROSTER[h % len(_FALLBACK_ROSTER)]


def render_problem(slide, palette, y, block):
    """Problem block: #N badge + prompt + optional subs + optional scratch grid.
    If block has an `image` field, places a small (~1.3"×1.3") picture on the right,
    top-aligned with the badge, and narrows the prompt text column to fit."""
    number_text = str(block.get("renumber", block["_number"]))
    challenge = block["_challenge_star"]
    if challenge and not number_text.endswith("*"):
        number_text = number_text + "*"
    badge_size = 0.52 if challenge or len(number_text) > 1 else 0.36
    add_qbadge(slide, PAGE_LEFT, y + 0.02, number_text, palette,
               size=badge_size, challenge=challenge)

    # Programmatic figure first (if the problem has one). Drawn inline below
    # the prompt, before any raster image stack.
    figure_spec = block.get("figure") or block.get("_figure")

    # Peterson per-problem images are problem CONTENT (figures the problem refers
    # to), not decoration. Render them INLINE below the prompt, full content-width,
    # at a legible size. Multi-panel problems (sorting grids etc.) stack vertically.
    image_paths = []
    multi = block.get("_images") or block.get("images")
    if multi and isinstance(multi, list) and multi:
        image_paths = list(multi)
    else:
        single = block.get("image") or block.get("_image")
        if single:
            image_paths = [single]
    inline_image_files = []
    for p in image_paths:
        f = Path(p) if Path(p).is_absolute() else Path("/tmp/byom_extract") / p
        if f.exists():
            inline_image_files.append(f)
        else:
            print(f"WARN: image not found {f}", file=sys.stderr)

    prompt = block["_prompt"]
    prompt_x = PAGE_LEFT + badge_size + 0.14
    prompt_w = PAGE_WIDTH - (badge_size + 0.14)
    prompt_h = est_text_height(prompt, 11.5, prompt_w)
    add_text(slide, prompt_x, y - 0.02, prompt_w, prompt_h, prompt,
             font=FONT_BODY, size=11.5, color=palette["ink"])
    y_after = y + max(badge_size, prompt_h) + 0.06

    # Render programmatic figure if present.
    if figure_spec:
        try:
            from figure_primitives import draw_figure
            FIG_MAX_W = 6.00
            FIG_MAX_H = 2.00
            used = draw_figure(slide, prompt_x, y_after, FIG_MAX_W, FIG_MAX_H,
                               palette, figure_spec)
            if used > 0:
                y_after += used + 0.08
        except Exception as e:
            print(f"WARN: figure render failed: {e}", file=sys.stderr)

    if inline_image_files:
        # Use the full prompt column width (minus badge indent)
        INLINE_MAX_W = PAGE_WIDTH - (prompt_x - PAGE_LEFT)
        # Height cap is PROPORTIONAL to image aspect — fit the image's natural
        # size into a column that's at most INLINE_MAX_W wide. If the image is
        # tall (aspect < 1), allow up to 3.5" tall (fits most Peterson figures
        # without clipping). For multi-image rows, shrink proportionally.
        n_imgs = len(inline_image_files)
        INLINE_MAX_H = 3.50 if n_imgs == 1 else (2.00 if n_imgs == 2 else 1.60)
        # Compactor may request a tighter height cap when it squeezed this
        # problem onto a page via shrink-to-fit. Honor that override.
        override_max_h = block.get("max_image_height")
        if override_max_h:
            INLINE_MAX_H = min(INLINE_MAX_H, float(override_max_h))
        emu_per_inch = 914400
        for inline_image_file in inline_image_files:
            try:
                tmp = slide.shapes.add_picture(str(inline_image_file),
                                               Inches(prompt_x), Inches(y_after))
                aspect = tmp.width / tmp.height if tmp.height else 1.0
                if aspect >= INLINE_MAX_W / INLINE_MAX_H:
                    final_w = INLINE_MAX_W
                    final_h = INLINE_MAX_W / aspect
                else:
                    final_h = INLINE_MAX_H
                    final_w = INLINE_MAX_H * aspect
                tmp.width = int(final_w * emu_per_inch)
                tmp.height = int(final_h * emu_per_inch)
                tmp.left = int(prompt_x * emu_per_inch)
                tmp.top = int(y_after * emu_per_inch)
                y_after = y_after + final_h + 0.10
            except Exception as e:
                print(f"WARN: inline image {inline_image_file} failed: {e}", file=sys.stderr)

    subs = block["_subs"] or []
    if subs:
        # Per-row height: long sub text wraps to 2 lines → grow the row.
        # Label column width = 4.80", font 11pt → ~62 chars per line.
        row_heights = []
        for sub in subs:
            label_text = sub.get("text", "") or ""
            n_lines = max(1, 1 + (len(label_text) // 62))
            row_heights.append(0.42 if n_lines == 1 else 0.42 + 0.26 * (n_lines - 1))
        sy = y_after
        import re as _re
        # Tighter list-style detection — require explicit list-indicator
        # phrases, not just "many". "How many liters?" asks for ONE number,
        # not a list.
        _LIST_RX = _re.compile(
            r"\b(list all|list every|write down\s+(all|every|as many)|"
            r"as many\s+\w+\s+as|name them all|all\s+possible|"
            r"how many.*(ways|kinds|types|different numbers))\b",
            _re.IGNORECASE,
        )
        for i, sub in enumerate(subs):
            add_sub_badge(slide, PAGE_LEFT + 0.50, sy, sub["label"], palette)
            label_text = sub.get("text", "") or ""
            # Join sub text with parent prompt to decide if this sub is
            # list-style (parent may say "write down as many 3-digit numbers").
            parent_prompt = block.get("_prompt", "") or ""
            is_list = bool(_LIST_RX.search(label_text + " " + parent_prompt))
            # Inline fill-in boxes: sub text contains `___` placeholders.
            blank_count = len(_re.findall(r'_{3,}', label_text))
            m = _re.search(r'\s*_{3,}\s*', label_text) if blank_count == 1 else None
            if m:
                # Single blank: comparator-style — left text | TINY box | right text.
                left = label_text[:m.start()].rstrip()
                right = label_text[m.end():].lstrip()
                add_text(slide, PAGE_LEFT + 0.86, sy - 0.02, 1.95, row_heights[i] - 0.10,
                         left, font=FONT_BODY, size=11, color=palette["ink"])
                add_dashed_blank(slide, PAGE_LEFT + 2.85, sy + 0.07,
                                 0.40, 0.22, palette["inputBorder"])
                add_text(slide, PAGE_LEFT + 3.35, sy - 0.02, 2.45, row_heights[i] - 0.10,
                         right, font=FONT_BODY, size=11, color=palette["ink"])
            elif blank_count >= 2:
                # Multiple blanks: render the whole line with underscores
                # replaced by wider spaced blanks (U+2015 HORIZONTAL BAR
                # looks like a handwriting line). No separate answer box —
                # the inline blanks ARE the answer slots.
                rendered = _re.sub(r'_{3,}', '――――――', label_text)
                add_text(slide, PAGE_LEFT + 0.86, sy - 0.02, PAGE_WIDTH - 0.86,
                         row_heights[i] - 0.10, rendered,
                         font=FONT_BODY, size=11, color=palette["ink"])
            elif is_list:
                # List-style sub: text spans the full width; a TALL multi-line
                # answer region sits BELOW the text. Student writes multiple
                # numbers across several lines.
                add_text(slide, PAGE_LEFT + 0.86, sy - 0.02, PAGE_WIDTH - 0.86, row_heights[i] - 0.10,
                         label_text, font=FONT_BODY, size=11, color=palette["ink"])
                # Grow the row to fit a tall answer region (3 lines tall)
                box_h = 0.90
                add_dashed_blank(slide, PAGE_LEFT + 0.86, sy + row_heights[i] - 0.04,
                                 PAGE_WIDTH - 0.86, box_h, palette["inputBorder"])
                # Add box height to this row's advancement (one-off)
                row_heights[i] += box_h + 0.12
            else:
                add_text(slide, PAGE_LEFT + 0.86, sy - 0.02, 4.80, row_heights[i] - 0.10,
                         label_text, font=FONT_BODY, size=11, color=palette["ink"])
                add_dashed_blank(slide, PAGE_LEFT + 5.76, sy + 0.02,
                                 PAGE_WIDTH - 5.76, 0.30, palette["inputBorder"])
            sy += row_heights[i]
        y_after = sy + 0.06

    # Decoder puzzle answer strip: a row of empty slots with target numbers
    # at the bottom and space for the matching letter at the top.
    decoder = block.get("decoder_grid") or (block.get("_decoder_grid") if "_decoder_grid" in block else None)
    if decoder:
        add_text(slide, PAGE_LEFT, y_after, 4.5, 0.22,
                 "Decode: write each matching letter above its number",
                 font=FONT_BODY, size=9, bold=True, color=palette["muted"])
        strip_y = y_after + 0.26
        n = len(decoder)
        gap = 0.06
        slot_w = (PAGE_WIDTH - gap * (n - 1)) / n
        slot_w = min(slot_w, 0.90)
        total_w = slot_w * n + gap * (n - 1)
        start_x = PAGE_LEFT + (PAGE_WIDTH - total_w) / 2
        for i, num in enumerate(decoder):
            x = start_x + i * (slot_w + gap)
            # Dashed letter slot (empty, student writes here)
            add_dashed_blank(slide, x, strip_y, slot_w, 0.46, palette["inputBorder"])
            # Target number below the slot, small + muted
            add_text(slide, x, strip_y + 0.52, slot_w, 0.24, str(num),
                     font=FONT_HEADING, size=11, bold=True,
                     color=palette["heading"],
                     align=PP_ALIGN.CENTER, margin=0.0)
        y_after = strip_y + 0.46 + 0.28 + 0.10

    if block.get("scratch_grid_h"):
        gh = block["scratch_grid_h"]
        add_text(slide, PAGE_LEFT, y_after, 2.5, 0.22, "Scratch work:",
                 font=FONT_BODY, size=9, bold=True, color=palette["muted"])
        add_grid(slide, PAGE_LEFT, y_after + 0.24, PAGE_WIDTH, gh, palette)
        y_after += 0.24 + gh + 0.10

    if block.get("answer_line"):
        add_text(slide, PAGE_LEFT, y_after + 0.04, 1.0, 0.30, "Answer:",
                 font=FONT_BODY, size=11.5, bold=True, color=palette["heading"])
        add_dashed_blank(slide, PAGE_LEFT + 1.0, y_after + 0.08,
                         PAGE_WIDTH - 1.0, 0.30, palette["inputBorder"])
        y_after += 0.42

    # Character placement: ONLY on problems with a large scratchpad (scratch
    # grid) — the character sits in the empty bottom-right corner of the
    # grid as a soft watermark. Skipped on problems with only small answer
    # blanks (not enough empty space, and the box is already tight).
    try:
        if block.get("scratch_grid_h"):
            corpus = (block.get("_prompt", "") or "") + " " + \
                " ".join((s.get("text", "") or "") for s in (block.get("_subs") or []))
            char_name = _pick_character_for(corpus, block.get("_number", ""))
            if char_name:
                # Prefer the persistent repo folder; fall back to the pipeline's
                # scratch copy if the repo isn't present.
                char_path = Path("/Users/rmt/git/online-math-tutors/byom-book-publishing/assets/characters") / f"{char_name}.png"
                if not char_path.exists():
                    char_path = Path(__file__).parent / "assets" / "characters" / f"{char_name}.png"
                if char_path.exists():
                    CHAR_SIZE = 0.90
                    # Bottom-right corner of the scratch grid area.
                    cx = PAGE_LEFT + PAGE_WIDTH - CHAR_SIZE - 0.08
                    cy = y_after - CHAR_SIZE - 0.08
                    slide.shapes.add_picture(str(char_path),
                                              Inches(cx), Inches(cy),
                                              width=Inches(CHAR_SIZE),
                                              height=Inches(CHAR_SIZE))
    except Exception as e:
        print(f"WARN: character placement failed: {e}", file=sys.stderr)

    return y_after


def render_title(slide, palette, y, block):
    text = block.get("text", "")
    # Allow 2-line titles for long headings (e.g., "Spaced-Practice: Equations
    # and Expressions"). ~42 chars fits one line at 22pt.
    two_line = len(text) > 42
    box_h = 1.05 if two_line else 0.54
    add_text(slide, PAGE_LEFT, y, PAGE_WIDTH, box_h, text,
             font=FONT_HEADING, size=22, bold=True, color=palette["heading"])
    return y + box_h + 0.06


BLOCK_RENDERERS = {
    "title": render_title,
    "warmup": render_warmup,
    "key_definition": render_key_definition,
    "teaching_slide": render_teaching_slide,
    "hline": render_hline,
    "illustration": render_illustration,
    "problem": render_problem,
}


# ----- page assembly ---------------------------------------------------

def render_homework_divider(pres, palette, level_name, grade, lesson_num, lesson_title, page_num):
    """Dedicated page break + HOMEWORK title bar per Section 3 rule 1."""
    slide = pres.slides.add_slide(layout_by_name(pres, f"BYOM {level_name} Page"))
    add_page_chrome(slide, palette, lesson_num, page_num,
                    footer_for(grade, level_name, lesson_num, lesson_title),
                    grade=grade, lesson_title=lesson_title, section="homework")
    # Big HOMEWORK title bar centered vertically-ish
    bar = add_rect(slide, PAGE_LEFT, 4.80, PAGE_WIDTH, 1.20,
                   fill=palette["primary"], line=None, radius=0.14)
    bar.line.fill.background()
    add_text(slide, PAGE_LEFT, 4.80, PAGE_WIDTH, 1.20, "HOMEWORK",
             font=FONT_HEADING, size=40, bold=True, color=palette["white"],
             align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, margin=0.0)
    add_text(slide, PAGE_LEFT, 6.20, PAGE_WIDTH, 0.40,
             "Problems for home practice",
             font=FONT_BODY, size=12, color=palette["muted"],
             align=PP_ALIGN.CENTER)
    set_notes(slide, "Homework divider page. The problems that follow are intended for home practice; teachers may still complete them in class if time permits.")


def render_page(pres, palette, level_name, grade, lesson_num, lesson_title,
                page_num, page_spec, section="classwork"):
    """Render a single page: title + stacked blocks."""
    slide = pres.slides.add_slide(layout_by_name(pres, f"BYOM {level_name} Page"))
    if page_spec.get("hidden"):
        slide.element.set("show", "0")
    add_page_chrome(slide, palette, lesson_num, page_num,
                    footer_for(grade, level_name, lesson_num, lesson_title),
                    grade=grade, lesson_title=lesson_title, section=section)
    y = PAGE_TOP_Y
    title = page_spec.get("title", "")
    if title:
        # On page 1: show Grade+Lesson eyebrow + Name: field on their own row
        # ABOVE the big title, so nothing collides with the title text.
        if page_num == 1:
            add_text(slide, PAGE_LEFT, y, 3.0, 0.30,
                     f"Grade {('K' if grade in (0,'K','k') else grade)}  ·  Lesson {lesson_num}",
                     font=FONT_HEADING, size=12, bold=True, color=palette["heading"])
            add_text(slide, PAGE_LEFT + 3.3, y, PAGE_WIDTH - 3.3, 0.30,
                     "Name:  _______________________________",
                     font=FONT_BODY, size=11, color=palette["ink"])
            y += 0.38
        y = render_title(slide, palette, y, {"text": title})

    # Decorative image in top-right corner (RSM-style small character accent).
    # Does not advance `y`; floats in the margin.
    deco = page_spec.get("decorative_image")
    if deco:
        deco_path = Path(deco) if Path(deco).is_absolute() else Path("/tmp/byom_extract") / deco
        if deco_path.exists():
            try:
                slide.shapes.add_picture(str(deco_path),
                                         Inches(7.05), Inches(0.55),
                                         height=Inches(1.3))
            except Exception as e:
                print(f"WARN: couldn't place decorative image {deco_path}: {e}",
                      file=sys.stderr)
    notes_parts = []
    teacher_notes_by_source = {}  # source_slide → notes text (dedupe)
    teacher_notes_order = []       # preserve first-seen order
    for block in page_spec.get("blocks", []):
        kind = block["type"]
        renderer = BLOCK_RENDERERS.get(kind)
        if renderer is None:
            print(f"WARN: unknown block type {kind!r}", file=sys.stderr)
            continue
        y = renderer(slide, palette, y, block)
        # Collect answer notes for this slide
        if kind == "problem" and block.get("_notes"):
            notes_parts.append(f"#{block.get('renumber', block['_number'])}: "
                                f"{block['_notes']}")
        # Collect teacher notes carried over from the Peterson source slide.
        if kind == "problem" and block.get("_teacher_notes"):
            key = block.get("_source_slide") or id(block)
            if key not in teacher_notes_by_source:
                teacher_notes_by_source[key] = block["_teacher_notes"]
                teacher_notes_order.append(key)
        # teaching_slide blocks carry notes directly on the block
        # (populated by landscape_to_yaml.py's full-slides mode from the
        # source slide's speaker notes).
        if kind == "teaching_slide" and block.get("teacher_notes"):
            key = block.get("source_slide") or id(block)
            if key not in teacher_notes_by_source:
                teacher_notes_by_source[key] = block["teacher_notes"]
                teacher_notes_order.append(key)
    all_notes = []
    for key in teacher_notes_order:
        label = f"— from source slide {key} —" if isinstance(key, int) else "— teacher notes —"
        all_notes.append(f"{label}\n{teacher_notes_by_source[key]}")
    if notes_parts:
        all_notes.append("Answer notes:\n" + "\n".join(notes_parts))
    if all_notes:
        set_notes(slide, "\n\n".join(all_notes))


# ----- level filtering per Section 3 rule 4 -----------------------------

def filter_blocks_for_level(blocks: list, level: str) -> list:
    """Drop problems whose difficulty doesn't belong at this level:
    - Regular: drop difficulty=hard
    - Advanced: drop difficulty=easy
    Core problems appear at both levels. Non-problem blocks always kept.
    """
    out = []
    for block in blocks:
        if block["type"] != "problem":
            out.append(block)
            continue
        diff = block.get("_difficulty", "easy")
        if level == "Regular" and diff == "hard":
            continue
        if level == "Advanced" and diff == "easy":
            continue
        out.append(block)
    return out


# ----- driver ----------------------------------------------------------

def render(yaml_path: Path, out_dir: Path, *,
           only_level: str | None = None, clean_stale: bool = True):
    data = yaml.safe_load(yaml_path.read_text())
    grade = data["grade"]
    lesson = data["lesson"]
    title = data["title"]

    # Index problems by number for quick lookup
    problems_by_number = {p["number"]: p for p in data.get("original_problems", [])}

    master_dir = Path("/Users/rmt/Documents/RMT/Print")
    out_dir.mkdir(parents=True, exist_ok=True)

    levels = ("Regular", "Advanced")
    if only_level is not None:
        if only_level.lower() not in ("regular", "advanced"):
            raise ValueError(f"only_level must be 'regular' or 'advanced', got {only_level!r}")
        levels = (only_level.capitalize(),)
    for level_name in levels:
        master = master_dir / f"RMT_BYOM_{level_name}_Master_Template.pptx"
        pres = Presentation(str(master))
        rm_all_slides(pres)
        palette = REG if level_name == "Regular" else ADV

        # No per-lesson cover slide — §1 explicitly forbids one. The grade
        # book has exactly ONE cover across all its lessons (see §1 top rule).
        # Lesson Opener (small RMT logo + LESSON # + Name blank + bold title
        # + hairline) is drawn by render_page() on page 1 instead.

        # Walk page_plan
        level_plan = data.get("page_plan", {}).get(level_name.lower(), [])
        page_num = 1
        section = "classwork"
        for entry in level_plan:
            if entry.get("type") == "homework_divider":
                render_homework_divider(pres, palette, level_name, grade, lesson, title, page_num)
                page_num += 1
                section = "homework"
                continue
            # Hydrate blocks (resolve `from:` references)
            blocks = [hydrate_block(dict(b), problems_by_number)
                      for b in entry.get("blocks", [])]
            # Filter per level
            blocks = filter_blocks_for_level(blocks, level_name)
            page_spec = {
                "title": entry.get("title", ""),
                "blocks": blocks,
                "decorative_image": entry.get("decorative_image"),
                "hidden": entry.get("hidden", False),
            }
            render_page(pres, palette, level_name, grade, lesson, title,
                        page_num, page_spec, section=section)
            page_num += 1

        grade_label = 'Kindergarten' if grade in (0, 'K', 'k') else f'Grade{grade}'
        base = f"RMT_BYOM_{grade_label}_Lesson{lesson}_{_slug(title)}_{level_name}.pptx"
        out_path = out_dir / base
        # Delete any stale pre-rename files for this same grade/lesson/level
        # so we never leave an "Introduction to Sets" next to an
        # "Order of Operations" for the same L1. Caller can opt out via
        # `clean_stale=False` when batching a Regular-source YAML and an
        # Advanced-source YAML back-to-back with distinct titles.
        if clean_stale:
            stale_glob = f"RMT_BYOM_{grade_label}_Lesson{lesson}_*_{level_name}.pptx"
            for p in out_dir.glob(stale_glob):
                if p.name != base:
                    try:
                        p.unlink()
                        print(f"CLEANED stale: {p.name}")
                    except Exception as e:
                        print(f"WARN: couldn't remove stale {p.name}: {e}", file=sys.stderr)
        pres.save(str(out_path))
        print(f"WROTE: {out_path}  ({len(pres.slides)} slides)")


def _slug(s: str) -> str:
    return "_".join(w for w in s.split() if w).replace(",", "").replace(":", "")


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("yaml_path")
    ap.add_argument("out_dir", nargs="?", default="/tmp/byom_extract")
    ap.add_argument("--only-level", choices=["regular", "advanced"],
                    help="Render only this level, not both.")
    ap.add_argument("--no-clean-stale", action="store_true",
                    help="Skip deleting other same-grade/same-lesson files "
                         "with different titles. Use when batching two "
                         "quarterly-shift YAMLs for the same grade/lesson.")
    args = ap.parse_args()
    render(Path(args.yaml_path), Path(args.out_dir),
           only_level=args.only_level, clean_stale=not args.no_clean_stale)


if __name__ == "__main__":
    main()
