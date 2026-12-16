"""Shared helpers for BYOM vertical US Letter workbook builders.
Honors CLAUDE_WORKBOOK_DESIGN_RULES.md Section 2 (color rules), 4 (typography), 5 (layout).
"""
import os
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.oxml.ns import qn
from lxml import etree

# ---------- Palettes ----------
REG = dict(
    primary=RGBColor(0x16, 0xA9, 0x61),
    secondary=RGBColor(0x00, 0xAD, 0xEC),
    coverAccent=RGBColor(0x2E, 0xE0, 0x92),
    heading=RGBColor(0x0B, 0x3D, 0x59),
    subBg=RGBColor(0xE3, 0xF5, 0xEC), subFg=RGBColor(0x0E, 0x7C, 0x47),
    ruleBg=RGBColor(0xEA, 0xF7, 0xF1), ruleKicker=RGBColor(0x0E, 0x7C, 0x47),
    zoneBg=RGBColor(0xF3, 0xF8, 0xFC),
    ink=RGBColor(0x0E, 0x1B, 0x2C), muted=RGBColor(0x5E, 0x6B, 0x7A),
    hairline=RGBColor(0xD4, 0xE1, 0xEC), inputBorder=RGBColor(0x8E, 0xA4, 0xBC),
    white=RGBColor(0xFF, 0xFF, 0xFF),
    pillText=RGBColor(0x0A, 0x1F, 0x55),
    starBg=RGBColor(0xFF, 0xC8, 0x3D), starFg=RGBColor(0x0A, 0x1F, 0x55),
    coral=RGBColor(0xFF, 0x5C, 0x6C), gold=RGBColor(0xFF, 0xC8, 0x3D),
    emerald=RGBColor(0x3D, 0xDC, 0x84), cyan=RGBColor(0x00, 0xAD, 0xEC),
)
ADV = dict(
    primary=RGBColor(0x0F, 0x2D, 0x74),
    secondary=RGBColor(0xFF, 0xC8, 0x3D),
    coverAccent=RGBColor(0xFF, 0xC8, 0x3D),
    heading=RGBColor(0x0F, 0x2D, 0x74),
    subBg=RGBColor(0xE6, 0xEE, 0xF8), subFg=RGBColor(0x0F, 0x2D, 0x74),
    ruleBg=RGBColor(0xFF, 0xF6, 0xDB), ruleKicker=RGBColor(0x9E, 0x6B, 0x00),
    zoneBg=RGBColor(0xF3, 0xF6, 0xFB),
    ink=RGBColor(0x0E, 0x1B, 0x2C), muted=RGBColor(0x5E, 0x6B, 0x7A),
    hairline=RGBColor(0xD4, 0xDF, 0xEC), inputBorder=RGBColor(0x8E, 0xA0, 0xBC),
    white=RGBColor(0xFF, 0xFF, 0xFF),
    pillText=RGBColor(0x0A, 0x1F, 0x55),
    starBg=RGBColor(0xFF, 0xC8, 0x3D), starFg=RGBColor(0x0A, 0x1F, 0x55),
    coral=RGBColor(0xFF, 0x5C, 0x6C), gold=RGBColor(0xFF, 0xC8, 0x3D),
    emerald=RGBColor(0x3D, 0xDC, 0x84), cyan=RGBColor(0x00, 0xAD, 0xEC),
)

FONT_HEADING = "Poppins"
FONT_BODY    = "Segoe UI"
FONT_MATH    = "Segoe UI"


# ---------- Slide + layout plumbing ----------
def rm_slide(pres, index):
    sldIdLst = pres.slides._sldIdLst
    sId = list(sldIdLst)[index]
    rId = sId.get(qn("r:id"))
    pres.part.drop_rel(rId)
    sldIdLst.remove(sId)

def rm_all_slides(pres):
    while len(pres.slides) > 0:
        rm_slide(pres, 0)

def layout_by_name(pres, name):
    for l in pres.slide_layouts:
        if l.name == name:
            return l
    raise RuntimeError(f"Layout {name!r} not found. Available: {[l.name for l in pres.slide_layouts]}")


# ---------- Primitives ----------
def add_rect(slide, left, top, w, h, fill=None, line=None, line_w=None, radius=None):
    sh = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,
        Inches(left), Inches(top), Inches(w), Inches(h)
    )
    if radius is not None and sh.adjustments and len(sh.adjustments) > 0:
        try:
            adj = max(0.0, min(0.5, radius / min(w, h)))
            sh.adjustments[0] = adj
        except Exception:
            pass
    if fill is None:
        sh.fill.background()
    else:
        sh.fill.solid(); sh.fill.fore_color.rgb = fill
    if line is None:
        sh.line.fill.background()
    else:
        sh.line.color.rgb = line
        if line_w is not None:
            sh.line.width = Pt(line_w)
    return sh

def add_oval(slide, left, top, w, h, fill=None, line=None, line_w=1.75, dashed=False):
    sh = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(left), Inches(top), Inches(w), Inches(h))
    if fill is None:
        sh.fill.background()
    else:
        sh.fill.solid(); sh.fill.fore_color.rgb = fill
    if line is None:
        sh.line.fill.background()
    else:
        sh.line.color.rgb = line
        sh.line.width = Pt(line_w)
        if dashed:
            ln = sh.line._get_or_add_ln()
            prstDash = etree.SubElement(ln, qn("a:prstDash"))
            prstDash.set("val", "dash")
    return sh

def add_hline(slide, x, y, w, color, weight_pt=0.75, dashed=False):
    line = slide.shapes.add_connector(1, Inches(x), Inches(y), Inches(x + w), Inches(y))
    line.line.color.rgb = color
    line.line.width = Pt(weight_pt)
    if dashed:
        ln = line.line._get_or_add_ln()
        prstDash = etree.SubElement(ln, qn("a:prstDash"))
        prstDash.set("val", "dash")
    return line

def add_text(slide, left, top, w, h, text, *, font=FONT_BODY, size=11, bold=False,
             italic=False, color=None, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP,
             line_spacing=1.15, fill=None, margin=0.04):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(margin); tf.margin_right = Inches(margin)
    tf.margin_top = Inches(0.02);    tf.margin_bottom = Inches(0.02)
    tf.vertical_anchor = anchor
    tf.auto_size = None
    lines = text.split("\n") if isinstance(text, str) else text
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        r = p.add_run(); r.text = ln
        r.font.name = font; r.font.size = Pt(size); r.font.bold = bold; r.font.italic = italic
        if color is not None:
            r.font.color.rgb = color
    if fill is not None:
        tb.fill.solid(); tb.fill.fore_color.rgb = fill
    return tb

def add_rich(slide, left, top, w, h, runs, *, align=PP_ALIGN.LEFT,
             anchor=MSO_ANCHOR.TOP, line_spacing=1.2, margin=0.04, fill=None):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(margin); tf.margin_right = Inches(margin)
    tf.margin_top = Inches(0.02);    tf.margin_bottom = Inches(0.02)
    tf.vertical_anchor = anchor
    tf.auto_size = None
    for i, para_runs in enumerate(runs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        for rd in para_runs:
            r = p.add_run()
            r.text = rd.get("text", "")
            r.font.name = rd.get("font", FONT_BODY)
            r.font.size = Pt(rd.get("size", 11))
            r.font.bold = rd.get("bold", False)
            r.font.italic = rd.get("italic", False)
            if rd.get("color") is not None:
                r.font.color.rgb = rd["color"]
    if fill is not None:
        tb.fill.solid(); tb.fill.fore_color.rgb = fill
    return tb

def add_dashed_blank(slide, left, top, w, h, color):
    sh = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(w), Inches(h))
    sh.fill.background()
    sh.line.color.rgb = color
    sh.line.width = Pt(0.75)
    ln = sh.line._get_or_add_ln()
    prstDash = etree.SubElement(ln, qn("a:prstDash"))
    prstDash.set("val", "dash")
    return sh

def add_underline(slide, left, top, w, color):
    return add_hline(slide, left, top, w, color, weight_pt=0.75)


# ---------- Badges ----------
def add_qbadge(slide, left, top, number_text, palette, size=0.36, *, challenge=False):
    """Square rounded question-number badge. Standard: primary fill, white text.
    Challenge: gold fill, dark navy text."""
    if challenge:
        bg = palette["starBg"]; fg = palette["starFg"]
    else:
        bg = palette["primary"]; fg = palette["white"]
    sq = add_rect(slide, left, top, size, size, fill=bg, line=None, radius=0.07)
    sq.line.fill.background()
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(size), Inches(size))
    tf = tb.text_frame
    tf.word_wrap = False
    tf.margin_left = Inches(0); tf.margin_right = Inches(0)
    tf.margin_top = Inches(0); tf.margin_bottom = Inches(0)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = number_text
    r.font.name = FONT_HEADING; r.font.size = Pt(12); r.font.bold = True
    r.font.color.rgb = fg
    return sq

def add_sub_badge(slide, left, top, letter, palette, size=0.26):
    """Oval sub-part badge, single uniform tint."""
    sh = add_oval(slide, left, top, size, size, fill=palette["subBg"], line=None)
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(size), Inches(size))
    tf = tb.text_frame
    tf.word_wrap = False
    tf.margin_left = Inches(0); tf.margin_right = Inches(0)
    tf.margin_top = Inches(0); tf.margin_bottom = Inches(0)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = letter
    r.font.name = FONT_HEADING; r.font.size = Pt(9); r.font.bold = True
    r.font.color.rgb = palette["subFg"]
    return sh


# ---------- Callout boxes ----------
def add_rule_box(slide, left, top, w, h, kicker, headline, body_runs, palette,
                 headline_h=0.34):
    """KEY DEFINITION / KEY RULE callout: tinted bg, colored kicker, bold headline, body.

    Pass a larger `headline_h` (e.g. 0.60) when the headline wraps to 2 lines so the
    body does not collide with it.
    """
    bg = add_rect(slide, left, top, w, h, fill=palette["ruleBg"], line=None, radius=0.1)
    bg.line.fill.background()
    add_text(slide, left + 0.22, top + 0.12, w - 0.44, 0.24, kicker,
             font=FONT_HEADING, size=9.5, bold=True, color=palette["ruleKicker"])
    add_text(slide, left + 0.22, top + 0.38, w - 0.44, headline_h, headline,
             font=FONT_HEADING, size=13, bold=True, color=palette["heading"],
             line_spacing=1.15)
    body_top = top + 0.44 + headline_h
    add_rich(slide, left + 0.22, body_top, w - 0.44, h - (body_top - top) - 0.08, body_runs,
             line_spacing=1.3)
    return bg

def add_warmup_bar(slide, left, top, w, text, palette):
    bar = add_rect(slide, left, top, w, 0.36, fill=palette["zoneBg"], line=None, radius=0.1)
    bar.line.fill.background()
    add_rich(slide, left + 0.22, top + 0.04, w - 0.44, 0.30,
             [[{"text":"Warm-up:  ", "size":10.5, "bold":True, "color":palette["ruleKicker"], "font":FONT_HEADING},
               {"text":text, "size":11, "color":palette["ink"]}]],
             line_spacing=1.1)
    return bar


# ---------- Grids ----------
def add_grid(slide, left, top, w_in, h_in, palette, cell_mm=5.0):
    """5mm squared math grid."""
    bg = add_rect(slide, left, top, w_in, h_in, fill=palette["white"],
                  line=palette["hairline"], line_w=0.5)
    cell_in = cell_mm / 25.4
    import math
    ncols = int(math.floor(w_in / cell_in + 0.0001))
    nrows = int(math.floor(h_in / cell_in + 0.0001))
    grid_color = RGBColor(0xDC, 0xE6, 0xEC)
    for c in range(1, ncols):
        x = left + c * cell_in
        ln = slide.shapes.add_connector(1, Inches(x), Inches(top),
                                         Inches(x), Inches(top + nrows * cell_in))
        ln.line.color.rgb = grid_color
        ln.line.width = Emu(3175)
    for r in range(1, nrows):
        y = top + r * cell_in
        ln = slide.shapes.add_connector(1, Inches(left), Inches(y),
                                         Inches(left + ncols * cell_in), Inches(y))
        ln.line.color.rgb = grid_color
        ln.line.width = Emu(3175)
    return bg


# ---------- Venn-style loop ----------
def add_venn_loop(slide, left, top, w, h, label, palette, *, stroke=None, tint_fill=None,
                  dashed=False, badge_bg=None, badge_fg=None):
    """Colored Euler-Venn loop with filled letter badge on the upper rim.

    stroke defaults to palette['primary']. badge_bg/fg default to primary/white.
    """
    if stroke is None:
        stroke = palette["primary"]
    if badge_bg is None:
        badge_bg = palette["primary"]
    if badge_fg is None:
        badge_fg = palette["white"]
    oval = add_oval(slide, left, top, w, h,
                    fill=tint_fill, line=stroke, line_w=1.75, dashed=dashed)
    # Subtle fill with transparency: python-pptx has no direct alpha, so we
    # leave tint_fill as a very light RGB (caller supplies e.g. RGBColor(0xEA,0xF7,0xF1)).
    # Letter badge pinned to upper-left rim
    bx = left - 0.08
    by = top - 0.08
    size = 0.34
    badge = add_oval(slide, bx, by, size, size, fill=badge_bg, line=None)
    tb = slide.shapes.add_textbox(Inches(bx), Inches(by), Inches(size), Inches(size))
    tf = tb.text_frame
    tf.word_wrap = False
    tf.margin_left = Inches(0); tf.margin_right = Inches(0)
    tf.margin_top = Inches(0); tf.margin_bottom = Inches(0)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = label
    r.font.name = FONT_HEADING; r.font.size = Pt(13); r.font.bold = True
    r.font.color.rgb = badge_fg
    return oval


# ---------- Speaker notes ----------
def set_notes(slide, text):
    ns = slide.notes_slide
    tf = ns.notes_text_frame
    tf.clear()
    lines = text.split("\n")
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        r = p.add_run(); r.text = ln
        r.font.name = FONT_BODY; r.font.size = Pt(11)


# ---------- Cover ----------
def build_cover(pres, palette, level_name, grade_num, lesson_num, lesson_title,
                tagline, extras_line, main_goals_notes):
    """Dark-background cover: pill, eyebrow, grade/lesson, title, tagline, decorative shapes.

    tagline: the small subtitle under the title (e.g. "Sets · Elements · Membership")
    extras_line: shown just above Student Name (e.g. "Core concepts · Practice & puzzles")
    """
    slide = pres.slides.add_slide(layout_by_name(pres, f"BYOM {level_name} Cover"))
    WHITE = palette["white"]
    SOFT  = RGBColor(0xDC, 0xE6, 0xF2)

    # 1) Level pill (top-right)
    pill_fill = palette["coverAccent"]
    pill = add_rect(slide, 5.88, 0.78, 1.9, 0.4, fill=pill_fill, line=None, radius=0.22)
    pill.line.fill.background()
    add_text(slide, 5.88, 0.80, 1.9, 0.36, level_name.upper(),
             font=FONT_HEADING, size=12, bold=True, color=palette["pillText"],
             align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, margin=0.0)

    # 2) Eyebrow (BUILD YOUR OWN MATH) in cover accent color
    add_text(slide, 0.72, 2.02, 6.5, 0.36, "BUILD YOUR OWN MATH",
             font=FONT_HEADING, size=14, bold=True, color=palette["coverAccent"])

    # 3) Grade + Lesson line
    add_text(slide, 0.72, 2.48, 6.5, 0.42,
             f"Grade {grade_num}  ·  Lesson {lesson_num}",
             font=FONT_HEADING, size=16, bold=True, color=WHITE)

    # 4) Main title
    add_text(slide, 0.72, 3.02, 7.05, 2.00, lesson_title,
             font=FONT_HEADING, size=40, bold=True, color=WHITE, line_spacing=1.05)

    # 5) Byline
    add_text(slide, 0.72, 5.05, 6.8, 0.42,
             "Russian Math Tutors  ·  Peterson Method Workbook",
             font=FONT_BODY, size=12, color=SOFT)

    # 6) Decorative Venn-style preview: two overlapping colored loops
    # Left loop (cyan) + three cover shapes inside (coral/gold/emerald)
    add_oval(slide, 1.05, 5.88, 2.95, 2.15, fill=None, line=palette["cyan"], line_w=2.0)
    add_text(slide, 1.15, 5.79, 0.48, 0.48, "A",
             font=FONT_HEADING, size=18, bold=True, color=WHITE)
    # Inside shapes: coral triangle, gold square, emerald circle
    add_oval(slide, 1.70, 6.56, 0.46, 0.46, fill=palette["coral"], line=None)
    add_rect(slide, 2.50, 6.38, 0.48, 0.48, fill=palette["gold"], line=None, radius=0.06)
    tri = slide.shapes.add_shape(MSO_SHAPE.ISOSCELES_TRIANGLE,
                                  Inches(3.05), Inches(7.05), Inches(0.46), Inches(0.46))
    tri.fill.solid(); tri.fill.fore_color.rgb = palette["emerald"]
    tri.line.fill.background()

    # Right loop (coverAccent)
    add_oval(slide, 4.45, 6.45, 2.95, 2.15, fill=None, line=palette["coverAccent"], line_w=2.0)
    add_text(slide, 6.86, 6.41, 0.48, 0.48, "B",
             font=FONT_HEADING, size=18, bold=True, color=WHITE)
    # Inside the right loop: gold triangle, coral square, cyan circle
    tri2 = slide.shapes.add_shape(MSO_SHAPE.ISOSCELES_TRIANGLE,
                                   Inches(5.00), Inches(7.05), Inches(0.46), Inches(0.46))
    tri2.fill.solid(); tri2.fill.fore_color.rgb = palette["gold"]
    tri2.line.fill.background()
    add_rect(slide, 6.32, 7.36, 0.48, 0.48, fill=palette["coral"], line=None, radius=0.06)
    add_oval(slide, 5.56, 7.72, 0.48, 0.48, fill=palette["cyan"], line=None)

    # "≠" between the loops (white)
    add_text(slide, 3.9, 6.94, 0.7, 0.72, "≠",
             font=FONT_MATH, size=28, bold=True, color=WHITE,
             align=PP_ALIGN.CENTER)

    # Little empty-set dashed ring under the left loop
    add_oval(slide, 1.55, 8.3, 1.1, 1.1, fill=None, line=palette["coverAccent"],
             line_w=1.8, dashed=True)
    add_text(slide, 1.55, 8.3, 1.1, 1.1, "Ø",
             font=FONT_MATH, size=32, bold=True, color=WHITE,
             align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, margin=0.0)

    # Tagline under the Venn
    add_text(slide, 0.72, 9.62, 7.06, 0.34, tagline,
             font=FONT_BODY, size=10.5, color=SOFT, align=PP_ALIGN.CENTER)

    # Hairline + extras + student name
    add_hline(slide, 0.72, 10.0, 7.06, SOFT, weight_pt=0.5)
    add_text(slide, 0.72, 10.08, 7.06, 0.30, extras_line,
             font=FONT_BODY, size=10, color=SOFT, align=PP_ALIGN.CENTER)
    add_text(slide, 0.72, 10.42, 7.06, 0.34,
             "Student Name:  _______________________________________",
             font=FONT_BODY, size=10.5, color=WHITE)

    set_notes(slide, main_goals_notes)
    return slide


# ---------- Page chrome ----------
def add_page_chrome(slide, palette, lesson_num, page_num, footer_text,
                    grade=None, lesson_title=None, section="classwork"):
    """Full-height colored side strip (RSM-style) + footer.

    Per design rules §1 + §8.6 + §8.11: strip lives on the OUTER edge
    of each page in a double-sided book — right on odd (recto) pages,
    left on even (verso) pages. Page num drives parity.

    `section` ("classwork" or "homework") drives a subtle visual marker:
    HW pages get thin lighter-tinted horizontal bands over the strip so
    students see at a glance they're in the homework section.
    """
    PAGE_W = 8.50
    STRIP_W = 0.52
    verso = (page_num % 2 == 0)
    strip_x = 0.00 if verso else PAGE_W - STRIP_W
    # Classwork: solid primary strip. Homework: same primary strip + a
    # dashed white line down the INNER edge (edge facing the content area).
    # Text on the strip (LESSON #, rotated title, logo, page #) is
    # center-aligned at strip_x + 0.26, so a line at the extreme inner edge
    # (0.03" wide margin) never overlaps any letter.
    strip = add_rect(slide, strip_x, 0.00, STRIP_W, 11.00,
                     fill=palette["primary"], line=None, radius=0.0)
    strip.line.fill.background()
    if section == "homework":
        # 45° diagonal hatching (`/` shape) filling the two text-free zones
        # on the strip: top (below LESSON #, above rotated title) and
        # bottom (below rotated title, above logo). Lines are drawn via
        # python-pptx line connectors in palette["white"].
        try:
            from pptx.enum.shapes import MSO_CONNECTOR
            from pptx.util import Pt
            TEXT_FREE_ZONES = [
                (1.04, 3.58),   # top: between LESSON # and rotated title
                (8.40, 9.56),   # bottom: between rotated title and logo
            ]
            spacing = 0.14
            line_w = Pt(0.8)
            for y_min, y_max in TEXT_FREE_ZONES:
                y_top = y_min
                while y_top + STRIP_W <= y_max:
                    # `/` diagonal: start bottom-left → end top-right
                    line = slide.shapes.add_connector(
                        MSO_CONNECTOR.STRAIGHT,
                        Inches(strip_x), Inches(y_top + STRIP_W),
                        Inches(strip_x + STRIP_W), Inches(y_top),
                    )
                    line.line.color.rgb = palette["white"]
                    line.line.width = line_w
                    y_top += spacing
        except Exception as e:
            import sys
            print(f"WARN: HW hatching failed: {e}", file=sys.stderr)
    # Top: LESSON + number
    add_text(slide, strip_x, 0.22, STRIP_W, 0.22, "LESSON",
             font=FONT_HEADING, size=7.5, bold=True, color=palette["white"],
             align=PP_ALIGN.CENTER, margin=0.0)
    add_text(slide, strip_x, 0.44, STRIP_W, 0.52, str(lesson_num),
             font=FONT_HEADING, size=26, bold=True, color=palette["white"],
             align=PP_ALIGN.CENTER, margin=0.0, anchor=MSO_ANCHOR.TOP)
    # Rotated vertical lesson identifier, centered in the strip
    # (reads bottom-to-top): "Grade G · Lesson L · <Title>".
    bits = []
    if grade is not None:
        g_label = 'K' if grade in (0, 'K', 'k') else grade
        bits.append(f"Grade {g_label}")
    bits.append(f"Lesson {lesson_num}")
    if lesson_title:
        bits.append(lesson_title)
    brand_txt = "  ·  ".join(bits)
    bw, bh = 4.60, 0.32  # pre-rotation width/height
    # Visual center of the strip (horizontal center), midpoint vertical.
    cx = strip_x + STRIP_W / 2
    cy = 6.00
    brand = add_text(slide, cx - bw/2, cy - bh/2, bw, bh, brand_txt,
                     font=FONT_HEADING, size=9, bold=True,
                     color=palette["white"],
                     align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, margin=0.0)
    try:
        # Recto strip (right): text reads bottom→top → rotate 270°.
        # Verso strip (left): text reads top→bottom (more natural when book
        # is open — both strips face outward) → rotate 90°.
        brand.rotation = 90 if verso else 270
    except Exception:
        pass
    # Small white RMT hand icon in the lower spine (above page number).
    import os
    from pptx.util import Inches as _Inches
    for logo_name in ("rmt_logo_reg.png", "rmt_logo_adv.png"):
        p = os.path.join(os.path.dirname(__file__), "assets", logo_name)
        if os.path.exists(p):
            try:
                # Logo horizontally centered in the strip.
                logo_x = strip_x + (STRIP_W - 0.24) / 2
                slide.shapes.add_picture(p, _Inches(logo_x), _Inches(9.68),
                                         width=_Inches(0.24), height=_Inches(0.29))
                break
            except Exception:
                pass
    # Bottom: page number centered in the strip
    add_text(slide, strip_x, 10.22, STRIP_W, 0.42, str(page_num),
             font=FONT_HEADING, size=13, bold=True, color=palette["white"],
             align=PP_ALIGN.CENTER, margin=0.0, anchor=MSO_ANCHOR.MIDDLE)
    # Main-body footer (narrower so it doesn't bleed under the side strip).
    # On verso pages, shift footer right so it starts past the strip.
    footer_left = 0.65 + (STRIP_W if verso else 0.0)
    footer_w = 7.20 - (STRIP_W if verso else 0.0)
    add_text(slide, footer_left, 10.40, footer_w, 0.26, footer_text,
             font=FONT_BODY, size=8.5, color=palette["muted"])


def footer_for(grade_num, level_name, lesson_num, lesson_title):
    g_label = 'K' if grade_num in (0, 'K', 'k') else grade_num
    return (f"Russian Math Tutors  ·  Build Your Own Math  "
            f"·  Grade {g_label} ({level_name})  ·  Lesson {lesson_num}: {lesson_title}")


# ---------- Picture helper ----------
def add_picture(slide, path, left, top, w, h):
    """Insert a picture scaled to fit (w, h). Nothing fancy."""
    return slide.shapes.add_picture(path, Inches(left), Inches(top),
                                    width=Inches(w), height=Inches(h))
