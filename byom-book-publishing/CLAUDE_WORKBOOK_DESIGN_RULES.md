Prompt for AI: You are developing new vertical US Letter pptx workbooks from our old pptx workbooks which are in landscape format. The transformation will take place according to the rules below. You will use the Regular and Advanced master template pptx files found in the same folder as this file. So:

INPUT:
This file CLAUDE_WORKBOOK_DESIGN_RULES.md
RMT_BYOM_Regular_Master_Template.pptx
RMT_BYOM_Advanced_Master_Template.pptx
Grade 3_Lesson 3_Equal sets, empty sets (Regular).pptx (visual reference for colors, rich diagrams, spacing, and polish)
Grade 3_Lesson 3_Equal sets, empty sets (Advanced).pptx (visual reference for colors, rich diagrams, spacing, and polish)
Original pptx file(s) -> ALWAYS prompt the user for the absolute path(s) with a plain open-ended free-text question. The user will provide the files or folder paths in the following variants:
   variant 1 (single file): [text](<Russian Math (BYOM)/Grade 3/Lessons 1-10/Grade 3_Lesson 1_Introduction_to_sets.pptx>)
   variant 2 (multiple files): [text](<Russian Math (BYOM)/Grade 3/Lessons 1-10/Grade 3_Lesson 1_Introduction_to_sets.pptx>) [text](<Russian Math (BYOM)/Grade 3/Lessons 1-10/Grade 3_Lesson 2_Defining sets.pptx>) [text](<Russian Math (BYOM)/Grade 3/Lessons 1-10/Grade 3_Lesson 3_Equal sets, empty sets.pptx>)
   variant 3 (top level lessons folder): [text](<Russian Math (BYOM)/Grade 3/Lessons 1-10>)
   
 Accept either ONE path or MULTIPLE paths (a few lessons at a time, e.g., 2 to 10 related lessons). DO NOT offer a multiple-choice list, DO NOT guess from files already sitting in the folder, DO NOT suggest the master templates or any previously-processed file as candidates. The user will paste the path(s). Just ask: "What is the absolute path (or paths, one per line) to the original landscape pptx lesson file(s)? (Optional: you can also paste a path to a Russian answer key file, or press enter to skip.)" and wait.

Optional Russian Answer Key -> If the user provides a Russian answer key file (or pasted Russian answer text), read and translate the answers accurately into English and match them to the corresponding problems. If any answers are missing (or no separate answer key is provided), solve and double-check the missing math problems yourself so ZERO answers are missing.

OUTPUT:
New files and folders will be created under the two corresponding root folders: Russian Math (BYOM Regular) and Russian Math (BYOM Advanced).
When creating the new files, their paths will follow the same format as the input files, but only under their new corresponding top-level/root folders.
For N input lessons, generate 2 × N separate vertical US Letter pptx files, one Regular: under the "Russian Math (BYOM Regular)" root folder and one Advanced: under the "Russian Math (BYOM Advanced)" root folder, for EACH lesson, each with speaker notes containing complete verified answers in this exact clean format:
#1: 3
#2: A
#3: 1000 meters.
(For multi-part problems use `#4a: 7`, `#4b: 26`, etc., with one answer per line.)
(For example: 1 input lesson -> 2 pptx files; 3 input lessons -> 6 pptx files: 3 Regular + 3 Advanced.)
When multiple lessons are provided together, analyze ALL problems across the batch, classify each into exactly one bucket, and allocate with the **no-duplicates rule**. These rules are **grade-agnostic and topic-agnostic** — they apply identically to Grade 1 addition, Grade 3 sets, Grade 5 fractions, Grade 7 algebra, and every other grade/topic combination.

**Scope of "course":** a course = one grade at one level. Each Grade-G syllabus has ~50 lessons, so there are TWO courses per grade: Regular Grade-G (all ~50 lessons at the Regular level) and Advanced Grade-G (same ~50 lessons at the Advanced level). The no-duplicates rule binds every lesson in a course together, not just the lessons in the current batch. When a batch extends a course with already-shipped lessons, the duplicate check must include those shipped files from the output folders, not just the current batch's drafts.

- **Core** (that lesson's key definitions, notation introductions, worked examples, visual proofs/models) → Regular AND Advanced of **the same lesson**. This is the ONLY allowed overlap and it lives on the level axis (same lesson, both levels), never on the lesson axis (same level, two different lessons). Tighter in Advanced (shorter headline, trimmed body, 1-row Key Definition where Regular has 2).
- **Easy / Standard** (guided practice, routine single-operation equations, mental-math drill grids, basic unit conversions, "list / name / identify" rows, 1-step word problems) → Regular only, each in its original lesson's slot. **Dropped from Advanced**, not compacted, not relocated as duplicates.
- **Hard / `*` Challenge** (multi-step word problems requiring 2+ operations, reverse / backward problems, balance / redistribution puzzles, nested order-of-operations, Olympiad-style logic, animal-count constraint problems, spatial reasoning without a given formula, `*`-starred originals) → Advanced only. Each hard problem has ONE home — its original lesson by default, or redistributed to a different lesson's Advanced if the topic fits better there, but then **removed** from its original slot. Never duplicated across two lessons in the Advanced course.

**Structural differentiation is MANDATORY — see Section 3 rule 4 for the exact check.** Advanced ≠ Regular + one tacked-on Challenge page. Pages 1..N of Advanced must have genuinely different content (fewer easy-drill rows, tighter definitions, `*` problems woven inline).

Keep all math symbols, original illustrations/images, vivid brand colors, and answers accurate, and visually check every page before finishing.

---

## RUNBOOK (self-contained — do not ask the user how to do these steps)

**Reusable scripts live at:** `/Users/rmt/git/yocoach/scripts/byom-workbook-builder/`
- `byom_helpers.py` — **mandatory shared helpers module.** `import` from this instead of copy-pasting palettes, cover chrome, or helper functions into every lesson script. Provides `REG` / `ADV` palettes, `build_cover`, `add_page_chrome`, `add_rule_box`, `add_qbadge`, `add_sub_badge`, `add_dashed_blank`, `add_grid`, `add_venn_loop`, `add_warmup_bar`, `set_notes`, `rm_all_slides`, `layout_by_name`, `footer_for`. With this in place each `build_gradeG_lessonL.py` is ~200–400 lines of *content only*, not ~1000 lines of duplicated plumbing.
- `pptx_dump.py <path>` — dumps per-slide shapes/text/images/notes as JSON to stdout. (Already guards `notes_slide.notes_text_frame is None` — do not regress.)
- `extract_images.py <src.pptx> <outdir>` — writes every embedded image to disk.
- `lint_build.py build_gradeG_lessonL.py ...` — pre-render linter. Flags em/en-dashes and `Classwork` / `Check your knowledge` banners in rendered strings (skips docstrings and `set_notes` args; `Homework` is allowed and expected per Section 3 rule 1), tight row-step loops that will collide, and `add_rule_box` headlines >70 chars missing a `headline_h` override. Run between Step 3 and Step 4 to save a build+render+inspect cycle.
- `build_grade3_lesson4.py` — reference generator (legacy; self-contained, pre-dates `byom_helpers.py`). Use it as a visual template for problem layout patterns only. New lesson scripts MUST `import` `byom_helpers` rather than copy its internals.
**Make sure your helpers enforce the vivid color rules in Section 2** (colored cover pill + colored cover shapes, colored Venn strokes + subtle tints + filled letter rim badges, colored table headers, and real embedded images from `orig_images/`).

**Step 0 — Grade pedagogy lookup (do this BEFORE touching any pptx).** Two per-grade reference files live next to this rules doc; read the Grade G section of each before classifying problems:
- **`ai-tutor-methodology.txt`** — RMT's per-grade pedagogical framing (K–8). Use the **"Grade N content"** paragraph to confirm what belongs at that grade, and the **"What's new in Grade N"** section (Grades 4, 6, 7, 8) to spot concepts that deserve protection as Core (e.g. fractions in Grade 4, quantifiers in Grade 6, functions in Grade 7, completing-the-square in Grade 8). The tone/conversation moves in that file are for the live AI tutor speaking to a student — they do NOT govern workbook prompt text, which should just state the problem cleanly.
- **`ai-tutor-syllabi.txt`** — normalized per-grade lesson list (K + Grades 1–8). Format is `<lesson#> | <topic>` with `## Quarter` headings (K / Grades 1–7) or `## Unit` + `### <section>` (Grades 7–8). Use it to:
  - Look up the official topic for Grade G lesson L: `awk '/^Grade G$/,/^Grade [GH]$/' ai-tutor-syllabi.txt | grep '^L |'` (two-digit lesson numbers need `^L '` not `^L |`).
  - Tag each problem in the current batch with its lesson's official topic BEFORE running the Section-3-rule-4 Core/Easy/Hard classification.
  - Do the Section-3-rule-4 Step C cross-course duplicate check: `grep -r 'signature phrase' "Russian Math (BYOM Regular)/Grade {G}/"` for every hard problem's unique phrase, confirming each lands in exactly one lesson across the full ~50/~95/~100-lesson course.

If the syllabi file is missing or out of date, regenerate it with `python /Users/rmt/git/yocoach/scripts/byom-workbook-builder/extract_syllabi.py > ai-tutor-syllabi.txt` (reads from the `syllabi/` folder of PDFs + Grade_8_Syllabus.docx).

**Step 1 — Working directory + venv.** Do all intermediate work in `/tmp/byom_work/` (not in the git repo).
```bash
mkdir -p /tmp/byom_work && cd /tmp/byom_work
/usr/bin/python3 -m venv venv              # MUST use macOS system Python 3.9. Homebrew Python 3.14 crashes lxml with "cannot import name 'Presentation'"
source venv/bin/activate
pip install --quiet python-pptx Pillow
cp /Users/rmt/Documents/RMT/Print/RMT_BYOM_Regular_Master_Template.pptx  regular_master.pptx
cp /Users/rmt/Documents/RMT/Print/RMT_BYOM_Advanced_Master_Template.pptx advanced_master.pptx
cp "<user-supplied-original.pptx>" original.pptx   # or original_1.pptx, original_2.pptx, ... for multi-lesson batches
cp /Users/rmt/git/yocoach/scripts/byom-workbook-builder/*.py .
```
**NEVER** name any script you write `inspect.py` — it shadows the stdlib `inspect` module that lxml requires, and every `from pptx import Presentation` will fail with a confusing circular-import traceback.

**Step 2 — Inspect sources.** Dump the original file(s) and both masters so you know slide dimensions, layouts, embedded images, speaker notes, and existing chrome. **Do everything in one batch** — no per-lesson round-trips.
```bash
# Masters once
python pptx_dump.py regular_master.pptx   > reg_dump.json
python pptx_dump.py advanced_master.pptx  > adv_dump.json

# All originals in one for-loop (N=1 for single-lesson runs, N=number of lessons otherwise)
mkdir -p _origrender
for i in 1 2 3; do
  python pptx_dump.py       original_${i}.pptx       > original_${i}_dump.json
  python extract_images.py  original_${i}.pptx       orig_images_${i}/ > orig_images_${i}.manifest.tsv
  soffice --headless --convert-to pdf --outdir _origrender original_${i}.pptx > /dev/null 2>&1
  pdftoppm -png -r 80 _origrender/original_${i}.pdf _origrender/l${i}
done
```
**Why render the originals to PNG?** Many problems are embedded as images (equation panels, number-line diagrams, cube silhouettes) that `pptx_dump` cannot extract as text. Viewing `_origrender/l*-*.png` in a 3×4 grid lets you see every classwork + homework problem across all lessons at once (see Step 6 montage tip).
Read each JSON and inspect `orig_images/`!
- The masters ship with sample slides on each layout — those are visual design examples (including colored covers, colored tables, and colored diagrams), not placeholder content to keep.
- The chrome (logo, "Build Your Own Math" header, REGULAR/ADVANCED pill, top/bottom hairlines) is already on the layout itself, so a new slide using the layout inherits it.
- The per-slide items you must add on each interior page are: lesson edge tab (top-right), footer line (`Russian Math Tutors · Build Your Own Math · Grade G ({Regular|Advanced}) · Lesson L: Topic`), and page number (flush right).
- **ALWAYS check `orig_images/`** and embed real original artwork (kids/girls, cubes, vases, gems, berries, function rules, geometric figures) into the new vertical slides instead of replacing pictures with plain text!

**Step 3 — Author a `build_gradeG_lessonL.py`.** Start from `byom_helpers.py` (do NOT clone the 1000-line reference generator wholesale). Skeleton:
```python
import os, sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from byom_helpers import (
    REG, ADV, FONT_HEADING, FONT_BODY, FONT_MATH,
    rm_all_slides, layout_by_name,
    add_rect, add_oval, add_hline, add_text, add_rich,
    add_dashed_blank, add_qbadge, add_sub_badge, add_rule_box,
    add_warmup_bar, add_grid, add_venn_loop,
    set_notes, build_cover, add_page_chrome, footer_for,
)
GRADE, LESSON_NUM, LESSON_TITLE = 3, 1, "Introduction to Sets"

def new_page(pres, palette, level_name, page_num):
    slide = pres.slides.add_slide(layout_by_name(pres, f"BYOM {level_name} Page"))
    add_page_chrome(slide, palette, LESSON_NUM, page_num,
                    footer_for(GRADE, level_name, LESSON_NUM, LESSON_TITLE))
    return slide

# def build_page1(...): ...  # content only; helpers do all chrome

def build(level_name, master_path, out_path):
    pres = Presentation(master_path)
    rm_all_slides(pres)
    palette = REG if level_name == "Regular" else ADV
    build_cover(pres, palette, level_name, GRADE, LESSON_NUM, LESSON_TITLE,
                tagline="…", extras_line="…", main_goals_notes="…")
    build_page1(pres, palette, level_name, page_num=1)
    # … more pages …
    if level_name == "Advanced":
        build_adv_challenge_page(pres, palette, page_num=N)
    pres.save(out_path)
```
- Always call `set_notes(slide, "...")` on every slide with a step-by-step answer key in `#1: …` / `#2a: …` format.
- When processing multiple lessons together, sort problems into Core (both), Easy/Standard (Regular), and Hard / `*` Challenges (Advanced), using `add_qbadge(..., challenge=True)` for the gold-on-navy `*` badge.

**Parallelize multi-lesson batches via subagents.** For N ≥ 2 lessons, author the per-lesson scripts in parallel instead of serially — send a single message with N `Agent` tool calls (one per lesson). Each subagent gets:
  1. A self-contained prompt with the lesson's Core/Easy/Hard problem split, speaker-note answers, and page outline.
  2. The absolute path to `byom_helpers.py` (must import, must not re-inline helpers).
  3. The constraint to produce ~5–7 pages for Regular, ~6–8 for Advanced, matching the problem budget.
  4. The Section 7 pre-delivery checklist to self-verify before returning.
This cuts wall-clock authoring roughly N-fold versus writing lessons one at a time. Only parallelize the **per-lesson content scripts** — Step 2 inspect, Step 3.5 lint, and Step 4 render all run centrally in the main session.

**Common layout pitfalls (exact spacing formulas — do NOT re-derive).** The linter checks all of these; prefer these constants up-front:
- **Sub-item row: `sub-badge` + stem text + dashed blank below it** → `row_gap ≥ 0.58 in` (stem 0.30 + blank 0.28). Loop: `y = base + i * 0.58`.
- **Sub-item row with two visual lines** (stem, then `"X = { ___ }"` beneath) → `row_gap ≥ 0.72 in`. Loop: `y = base + i * 0.72`.
- **`add_rule_box`: headline that wraps to 2 lines** → pass `headline_h=0.60` and bump `h` to 2.10 in (1-line body) or 2.30 in (2-line body). Any headline >~70 chars will wrap.
- **Mental-math zone cell**: at 3 columns the last column sits at `x = 5.60`. Keep `(x_offset + blank_width) ≤ 2.15` so the blank stops before the `x = 7.75` right margin. Safe pattern: text at `x`, blank at `x + 1.35, width 0.85`.
- **Right-column diagram next to left-column text**: text box `width ≤ 2.85 in` when the diagram is at `x ≥ 4.00`; `width ≤ 4.40 in` when the diagram is at `x ≥ 6.15`. The Section 7 "zero text/diagram collisions" rule.
- **Title line**: ≤ 5.10 in wide, ≥ 0.54 in tall; drop the "Lesson N:" prefix (the edge tab shows it).
- **Dashed answer blank**: 0.28–0.32 in tall. Writing lines between blanks need 0.10–0.14 in of whitespace above the next element.

**After `build()`**, remove the template sample slides inherited from the master with `rm_all_slides(pres)` from `byom_helpers.py` (not a hand-rolled `while` loop).

**Step 3.5 — Pre-render lint (MANDATORY before Step 4).** Catch the forbidden-string and row-collision bugs before you waste a render + QA cycle:
```bash
python lint_build.py build_grade3_lesson*.py
```
Fix every `FORBIDDEN` line (speaker notes are exempt from the em-dash rule; the linter already skips `set_notes` args). Review each `WARN` — most are real layout bugs; the handful that are intentional dense grids can be ignored.

**Step 4 — Build + render (batched).** Build and render every lesson × level in a single bash loop, then produce one *montage grid* image per output file so Step 6 can inspect each book at a glance:
```bash
# Build everything
for f in build_grade*_lesson*.py; do python "$f" .; done

# Render everything (reset dirs first so stale PDFs/PNGs don't creep in)
rm -rf renders_reg renders_adv montages && mkdir -p renders_reg renders_adv montages
for pptx in RMT_BYOM_Grade*_Regular.pptx; do
  base=$(basename "$pptx" .pptx)
  soffice --headless --convert-to pdf --outdir renders_reg "$pptx" > /dev/null 2>&1
  pdftoppm -png -r 120 "renders_reg/${base}.pdf" "renders_reg/${base}"    # 1020 × 1320 px
  # One wide, scaled-down grid per book for a single-shot visual scan
  magick montage "renders_reg/${base}-"*.png -tile 4x -geometry 300x390+8+8 "montages/${base}.png"
done
for pptx in RMT_BYOM_Grade*_Advanced.pptx; do
  base=$(basename "$pptx" .pptx)
  soffice --headless --convert-to pdf --outdir renders_adv "$pptx" > /dev/null 2>&1
  pdftoppm -png -r 120 "renders_adv/${base}.pdf" "renders_adv/${base}"
  magick montage "renders_adv/${base}-"*.png -tile 4x -geometry 300x390+8+8 "montages/${base}.png"
done
```
`soffice` is `/opt/homebrew/bin/soffice` (also `/Applications/LibreOffice.app/Contents/MacOS/soffice`). `pdftoppm` ships with poppler. `magick` ships with ImageMagick (`brew install imagemagick`); on older installs use `montage` instead of `magick montage`.

**Step 5 — Structural + text QA.** Re-load both pptx, confirm slide count and canvas size, and scan for forbidden strings before looking at pixels.
```python
from pptx import Presentation
for path in ["..._Regular.pptx", "..._Advanced.pptx"]:
    p = Presentation(path)
    blob = "\n".join(sh.text_frame.text for s in p.slides for sh in s.shapes if sh.has_text_frame)
    # "Classwork" / "Check your knowledge" banners are forbidden — classwork is implicit.
    # "Homework" IS required: every lesson must have a visible HOMEWORK section.
    assert "Classwork" not in blob
    assert "Check your knowledge" not in blob
    assert "HOMEWORK" in blob or "Homework" in blob, "every lesson must have a Homework section"
    assert "—"     not in blob   # em-dash
    assert "–"     not in blob   # en-dash
    assert "⚽"     not in blob   # font-missing glyph on Mac renders as a tofu/black dot
    assert "\U0001F337" not in blob   # 🌷 — same
    assert p.slide_width.inches == 8.5 and p.slide_height.inches == 11.0
    for s in p.slides:
        assert s.notes_slide.notes_text_frame.text.strip(), "every slide needs a speaker-notes answer key"
```

**Step 6 — Visual QA (montage first, drill in second).** Do NOT `Read` every `-N.png` sequentially. Instead:
  1. `Read montages/RMT_BYOM_*.png` — one grid per book shows every page at a readable thumbnail size. For a 3-lesson batch that's 6 reads instead of 35.
  2. From the grid, identify specific pages with issues (text/diagram collision, clipped title, wireframe loop, missing artwork, etc).
  3. Only then `Read` the full-resolution `renders_{reg,adv}/*-N.png` for the pages that need a closer look.

Specifically watch for:
- **Cover richness & contrast.** Cover MUST keep the top-right colored level pill (`REGULAR` in `#2EE092` / `ADVANCED` in `#FFC83D`), colored `BUILD YOUR OWN MATH` eyebrow, white main title, and vivid colored cover shapes (cyan/emerald/gold/coral) — NEVER plain white wireframes or dark text on dark cover!
- **Colorless wireframes.** Tables MUST have colored primary/secondary headers + tinted data rows; Euler-Venn loops MUST have colored strokes (`1.75–2 pt`), subtle colored fills, and filled colored letter badges (`A`, `B`, `C`) — NEVER dull black-and-white outlines!
- **Missing original artwork.** Verify all pictures extracted into `orig_images/` were embedded cleanly (NEVER replaced with plain text like `G1 ball`, `G2 ball`).
- **Title clipped.** A 22pt bold Poppins title in a 0.50"-tall box wraps to a 2nd line and gets hidden by the next element. Give the title ≥ 0.54" and ≤ 5.10" width, drop the "Lesson N:" prefix (edge tab already shows it).
- **Body text colliding with a right-side diagram.** When a page or Worked Example has a right-column diagram at x ≥ 4.00" (or x ≥ 6.15"), keep the left text box strictly clear of the loop edge!
- **Blank-answer cells overlapping a diagram.** Same rule for 6-blank grids; shrink per-column width to ≤ 1.40".
- **Rule-box headline collision.** 2-line headline with `headline_h=0.34` will overlap the body text — see Common layout pitfalls above.
- **Emoji fallback glyphs.** Segoe UI on Mac has no soccer-ball / tulip — never use raw emojis in text boxes (use extracted images from `orig_images/` or crisp vector shapes instead).
- **Missing speaker notes.** Every slide needs a complete step-by-step answer key in notes.
- **Any em/en dash sneaking into "scratch work for problems 2–3:" style ranges** — write "2 and 3" or "2 to 6" instead.

Repeat Step 4 → Step 6 until every page passes. The montage grid lets you confirm "every page passes" in a single scan without re-visiting every PNG.

**Step 7 — Deliver.** Copy the final pptx files into their corresponding canonical paths `/Users/rmt/git/online-math-tutors/byom-book-publishing/Russian Math (BYOM Regular)/Grade {G}/Lessons {Range}/Grade {G}_Lesson/` and `/Users/rmt/git/online-math-tutors/byom-book-publishing/Russian Math (BYOM Advanced)/Grade {G}/Lessons {Range}/`), then report the absolute paths and a one-line QA summary to the user. Do not commit to git unless explicitly asked.

---

# Russian Math Tutors — Build Your Own Math (BYOM)
## Official Vertical Workbook Design & Generation Rules (for Claude Code)

Use these rules whenever generating or editing **Build Your Own Math (BYOM)** lesson workbooks for **Russian Math Tutors (RMT)**. Every lesson must work cleanly across **three outputs at once**:
1. **Print / PDF Workbooks** (clean white US Letter pages, binding margin, 5mm squared math grids)
2. **Online Whiteboard Upload** (high-contrast typography, rich colored diagrams, generous writing blanks)
3. **AI Tutor V2 Extraction** (100% selectable native text boxes, Unicode math symbols, explicit units, answer keys in Speaker Notes)

---

## 1. Mandatory Master Templates & Page Geometry

Always start from the official Master Template matching the book level — **never invent a blank 16:9 deck or alter slide dimensions**:
- **Regular Book Template:** `RMT_BYOM_Regular_Master_Template.pptx`
- **Advanced Book Template:** `RMT_BYOM_Advanced_Master_Template.pptx`

| Property | Exact Specification |
|---|---|
| **Canvas Size** | **US Letter Portrait:** `8.5 × 11.0 in` (`612 × 792 pt`) |
| **Safe Content Margins** | Left `x = 0.65 in` (binding clearance), Right edge `x = 7.77 in` (`width = 7.12 in`), leaving clean `0.21 in` breathing space before the full-height right side strip (`x = 7.98..8.50`) |
| **Whole-Grade Title Cover (ONLY 1 per Grade Book — NO dark cover per lesson!)** | **1 Grade Book Cover** (`BYOM Regular/Advanced Cover`) + **1 Clean White Inner Title Page** (`BYOM Regular/Advanced Title Page`, says `Complete Grade Workbook`, never `Lessons 1-10`) are used **ONLY ONCE for the whole Grade book**. **NEVER** add a dark full-page cover slide to individual lesson files (saves printer ink!). |
| **Top of Every Page (Peterson-Style Bar)** | Sleek full-width tinted running header bar (`x = 0.65..7.98, y = 0.26..0.64, h = 0.38 in`, flowing seamlessly into the right side strip): Left displays **`Grade G, Lesson L: <lesson-title>`** (`9.8 pt` Bold); Right displays `Build Your Own Math` + compact `REGULAR` / `ADVANCED` pill. |
| **Lesson Page 1 Opener vs. Continuation Pages** | **Every individual lesson starts directly on Page 1 (`BYOM Regular/Advanced Page`)** with a compact white Lesson Opener header (`y = 0.84..1.73`, taking `< 20%` of the page — strictly `<= 30%` max, low printer ink: small RMT logo + `LESSON L` kicker + `Name: ______` + bold Lesson Title + crisp double hairline). **Continuation pages (Page 2+)** skip the opener and start problems straight at `y = 0.90` directly under the top bar (saving `+0.70 in` of math workspace!). |
| **Side of Every Page (RSM Full-Height Strip)** | Full-height vertical colored outer strip (`x = 7.98..8.50, y = 0..11.0, w = 0.52 in`, Emerald `#16A961` on Regular / Deep Navy `#0F2D74` on Advanced): **`LESSON` + `#`** at top (`y = 0.18..0.94`), rotated vertical `RUSSIAN MATH TUTORS · BUILD YOUR OWN MATH` + white RMT hand icon in lower spine, and **Page Number** centered cleanly at bottom (`y = 10.22..10.68`). |
| **Footer Chrome** | Subtle hairline at `y = 10.34 in`; footer left: `Grade G Regular/Advanced · Build Your Own Math`; footer right: `© Russian Math Tutors`. |
| **Slide Layouts** | `BYOM Regular Cover`, `BYOM Regular Title Page`, `BYOM Regular Page`, `BYOM Regular Blank` (and `Advanced` equivalents) |

---

## 2. Two-Level Color System (Vibrant Brand Colors — Zero Random Question Colors!)

Each Grade has **two distinct books** (**Regular** and **Advanced**). Never mix Regular and Advanced palettes inside the same file.

### Level A — Regular Book (Emerald + Cyan-Blue, RMT Logo Palette)
| Token | Hex | Usage |
|---|---|---|
| `primary` | `#16A961` | **ALL** standard question number badges (`1, 2, 3...`), lesson edge tab, primary Venn loops, table header cell 1 |
| `secondary` | `#00ADEC` | Secondary Venn loops, worked example loops, table header cell 2, diagram accents |
| `coverAccent` | `#2EE092` | Cover top-right `REGULAR` pill fill & `BUILD YOUR OWN MATH` eyebrow |
| `heading` | `#0B3D59` | Page headings, equation text, set notation, table values |
| `subBg` / `subFg` | `#E3F5EC` / `#0E7C47` | **ALL** sub-part badges (`a, b, c, d, e`) — ALWAYS one uniform tint |
| `ruleBg` / `ruleKicker` | `#EAF7F1` / `#0E7C47` | Key Definition / Rule callout box background & eyebrow |
| `zoneBg` | `#F3F8FC` | Warm-up bars, worked example zones, dot-to-dot canvas, diagram stages |
| `ink` / `muted` | `#0E1B2C` / `#5E6B7A` | Body copy / captions & footers |
| `hairline` / `inputBorder` | `#D4E1EC` / `#8EA4BC` | Section dividers / dashed answer boxes & writing lines |

### Level B — Advanced Book (Deep Navy + Warm Gold, RMT Website Palette)
| Token | Hex | Usage |
|---|---|---|
| `primary` | `#0F2D74` | **ALL** standard question number badges (`1, 2, 3...`), lesson edge tab, primary Venn loops, table header cell 1 |
| `secondary` / `starBg` | `#FFC83D` | **ONLY** hard challenge `*` badges (`3*`, `14*`...), Cover `ADVANCED` pill, Cover eyebrow, secondary Venn loops, table header cell 2 |
| `starFg` | `#0A1F55` | Text inside gold `*` badges, cover pill, and gold table headers |
| `ruleKicker` | `#9E6B00` | Key Definition eyebrow text (high-contrast gold ink on light cream) |
| `subBg` / `subFg` | `#E6EEF8` / `#0F2D74` | **ALL** sub-part badges (`a, b, c, d, e`) — ALWAYS one uniform tint |
| `ruleBg` | `#FFF6DB` | Key Definition / Rule callout box background |
| `zoneBg` | `#F3F6FB` | Warm-up bars, worked example zones, dot-to-dot canvas, diagram stages |
| `ink` / `muted` | `#0E1B2C` / `#5E6B7A` | Body copy / captions & footers |
| `hairline` / `inputBorder` | `#D4DFEC` / `#8EA0BC` | Section dividers / dashed answer boxes & writing lines |

### Supporting Diagram & Visual Element Palette (Keep Workbooks Lively & Kid-Friendly!)
**"Single-color question numbers" does NOT mean dull black-and-white wireframes!** Keep question numbers strictly uniform while making covers, diagrams, tables, and illustrations rich and engaging:
- **Cover Slide (MUST preserve template richness):**
  - Keep the top-right colored level pill (`REGULAR` in `#2EE092` with `#0A1F55` text; `ADVANCED` in `#FFC83D` with `#0A1F55` text) — NEVER delete it!
  - Keep `BUILD YOUR OWN MATH` in `coverAccent` (`#2EE092` on Regular, `#FFC83D` on Advanced) — NEVER turn it plain white!
  - Use **vivid colored cover geometry** (cyan `#00ADEC` loop, emerald `#2EE092` or gold `#FFC83D` loop, gold `#FFC83D` center symbol badge, coral `#FF5C6C` / gold `#FFC83D` / emerald `#3DDC84` shapes inside sets, dashed gold `Ø` ring) — NEVER replace cover graphics with plain white outlines!
  - Update the bottom topics line to match the level (`Challenge puzzles (*)` on Advanced, `Practice & puzzles` on Regular).
- **Euler-Venn & Set Diagrams (NEVER dull gray wireframes!):**
  - Draw Set A loop with a crisp **`1.75–2 pt` colored stroke** (`primary`: `#16A961` on Regular, `#0F2D74` on Advanced) and a very subtle colored fill tint (`6–10%` opacity).
  - Draw Set B loop (or intersecting second loop) with **`secondary`** (`#00ADEC` on Regular, `#FFC83D` or `#00ADEC` on Advanced) + subtle `6–10%` opacity tint so overlapping regions are immediately clear!
  - Pin a **filled colored circle badge** (`0.28 in`, white bold letter `A`, `B`, `C`, `D`) on the top-left/top-right rim of every diagram loop (matching Lesson 3 berry sets!).
  - Use bright kid-friendly colors (`#FF5C6C` coral, `#00ADEC` cyan, `#16A961` emerald, `#FFC83D` gold) for geometric elements (`●`, `▲`, `■`, `★`, `◆`) inside visual diagrams.
- **Tables (MUST match Master Template Slide 4):**
  - NEVER build plain black-and-white wireframe tables!
  - Fill row/column header cells with `primary` (white bold text) and `secondary` (white bold text on Regular, `#0A1F55` dark navy bold text on Advanced), tint the given data row with `zoneBg` (`#F3F8FC` / `#F3F6FB`), and leave student answer cells crisp `#FFFFFF` white with `hairline` (`0.85 pt`) borders.

### Strict Color Discipline (Non-Negotiable)
1. **NEVER** assign different colors to standard question numbers (`1, 2, 3...`). Every standard question inside a book MUST share the exact same single `primary` badge color.
2. **NEVER** cycle pastel colors across sub-parts (`a, b, c, d, e`). Every sub-part circle inside a book MUST use the exact same `subBg` / `subFg` pair.
3. **ONLY** hard/challenge questions use the `*` suffix and challenge highlight (`#FFC83D` gold fill with `#0A1F55` dark navy text in Advanced).
4. **NEVER** recolor, tint, or distort the official RMT thick logo. Use the full-color logo on white interior pages and the white monochrome logo on dark covers.

---

## 3. Curriculum, Artwork Preservation & Branding Rules (Non-Negotiable)

1. **Every lesson ends with a dedicated Homework section** marked by a page break + `HOMEWORK` title bar.
   - **"Classwork" is implicit, never labeled.** Problems before the Homework break are just the lesson's main sequence. Do NOT print a `Classwork` or `Check your knowledge` label on any slide — that was a Peterson artifact we intentionally drop.
   - **"Homework" IS labeled.** The Homework section always appears, and always with a visible `HOMEWORK` title bar on its own page.
   - **Which problems go into Homework.** If the Peterson original has an explicit Homework section (its slides carry the `Homework` header), those problems become the Homework section verbatim. If the original has no Homework section, promote the LAST **30–40 %** of the lesson's problems into Homework (round up): a 7-problem lesson → 3 in Homework, a 10-problem lesson → 4, a 5-problem lesson → 2.
   - **Numbering runs continuously, not restarting at the Homework break.** Problems are `1, 2, 3, …, N` across both classwork and homework. (The Peterson originals restart Homework at `#1`; renumber on your way out.)
   - **Homework respects the Regular vs Advanced split (rule 4 below).** Easy/Standard homework problems → Regular only; Hard/`*` homework problems → Advanced only; Core homework problems → both books. The no-duplicates rule binds across the course exactly as it does for classwork.
   - A lesson whose Homework section would be empty after applying the Regular vs Advanced split for a given level (e.g. all the hard problems went to Advanced) MUST still show the HOMEWORK page break in that book but may contain only a note like "No homework for this level" — the structural presence is what the student + teacher expect.
2. **Mandatory `"Build Your Own Math"` branding:**
   - Must appear clearly on every Cover (`BUILD YOUR OWN MATH`), every interior page header (`Build Your Own Math`), and every footer (`Russian Math Tutors · Build Your Own Math · ...`).
3. **ALWAYS Extract & Reuse Original Illustrations (NEVER Downgrade to Plain Text!):**
   - Inspect `orig_images/` extracted in Step 2 BEFORE designing slides.
   - Whenever the original slide has meaningful artwork (kids/girls with balls & flowers, 3D cubes, flower vases, sapphires/rubies, fruit/berries, function machines, number lines, geometric figures, or formula images), **embed the real image from `orig_images/` cleanly on the vertical page** (removing ugly white boxes if needed).
   - **NEVER** replace an original picture with text placeholders like `"G1 ball, G2 ball"` or `"Use the rule your teacher shows on the board"`!
4. **Regular vs. Advanced Multi-Lesson Content Split (no duplicates, structural differentiation required).** These rules are grade-agnostic and topic-agnostic — they apply identically whether you are building Grade 1 lesson 4 on counting, Grade 3 lesson 17 on union of sets, Grade 5 lesson 22 on multiplying fractions, or Grade 8 lesson 31 on quadratic equations. Substitute the topic names in the examples below with whatever topic the current lesson covers.

   **Step A — Classify every problem** in the batch into one of three disjoint buckets. No problem is in two buckets.
   - **Core** — the lesson's key definitions, notation introductions (e.g. `∈`, `∉`, `Ø`, `π`, `≅`, `∠`, `≤`), worked examples that demonstrate the procedure once, visual proofs or models (set loops, Venn diagrams, fraction bars, number lines, area models, geometric constructions, lattice points, coordinate planes).
   - **Easy / Standard** — guided practice, routine single-operation equations (`x + 215 = 612`, `3/4 × 2 = ?`, `12 ÷ 4 = ?`), mental-math drill grids (4×3 or 4×4 arithmetic), basic unit conversions, "list / name / identify" rows, 1-step word problems where the required operation and the answer unit are both stated in the question.
   - **Hard / `*` Challenge** — multi-step word problems requiring 2+ operations to reach the answer, reverse / backward problems (given the result, find the input), balance / redistribution / equal-split puzzles, nested order-of-operations, Olympiad-style logic (constraint-based counting such as "N legs, M heads, find animals"), spatial reasoning without a given formula (fold-this-into-a-cube, which-figure-fits), `*`-starred problems in the original.

   **Step B — Allocate with the no-duplicate rule.** A **course** = Grade G at one level. One grade has TWO courses: Regular Grade-G and Advanced Grade-G. Within one course, every original problem appears **exactly once across ALL ~50 lessons**.

   Scope table (✓ = problem may live here, ✗ = may not):

   |                                              | Regular L_k | Advanced L_k | Regular L_m (k≠m) | Advanced L_m (k≠m) |
   |----------------------------------------------|:-----------:|:------------:|:-----------------:|:------------------:|
   | Core concept originally from L_k             |     ✓       |      ✓       |         ✗         |          ✗         |
   | Easy/Standard problem originally from L_k    |     ✓       |      ✗       |         ✗         |          ✗         |
   | Hard / `*` problem originally from L_k       |     ✗       |      ✓ (home)|         ✗         |     ✓ (if relocated, see below) |

   - **Regular** = Core + Easy/Standard + accessible puzzles, each problem in its original lesson's slot.
   - **Advanced** = Core (tightened: shorter headlines, trimmed body text, 1-row Key Definition instead of Regular's 2-row) + Hard / `*` Challenges only. Easy drills are **dropped**, not compacted and not relocated as duplicates.
   - "Pulled across the batch" means selected from the pool of all hard problems and placed in **exactly one** lesson's Advanced. A hard problem may be moved from L3's original slot into L1 Advanced if the topic fits better there — but it is then **removed** from L3 Advanced in exchange, never duplicated. The relocation column (right-most) in the table is EITHER–OR with the home column, never both.
   - **Only allowed overlap**: a Core concept may appear in BOTH Regular AND Advanced of the **same** lesson. It must not also appear in a different lesson's Regular or Advanced within the same course.

   **Step C — Structural differentiation check (MANDATORY — run before Step 4 render).** For each lesson's `build(level_name, ...)`:
   - Regular and Advanced MUST call **different** per-page builders for the interior pages, OR a shared builder that branches on `level_name` for more than a `*` badge swap (e.g. drops rows from loops, substitutes problem text, replaces a drill grid with a challenge).
   - **Forbidden shape**: `build()` for Advanced identical to Regular with one extra `build_adv_challenge_page(...)` appended. If your diff between Regular and Advanced `build()` is purely "appended one slide, no changes to pages 1..N-1", you have failed the split.
   - **Size invariant**: Advanced total text-run count and file size should be **≥** Regular (reflecting hard problems replacing drills). Advanced smaller than Regular means you dropped drills without replacing them with challenges.
   - **Cross-batch duplicate check**: run the signature grep against **the full course**, not just the current batch. Include every file already shipped to `Russian Math (BYOM Regular)/Grade {G}/` and `Russian Math (BYOM Advanced)/Grade {G}/` plus the drafts about to be shipped. Pick one unique phrase per hard problem (e.g. a distinctive noun + number pair like `"67 stickers"`, `"21 more legs than noses"`, `"13 cm by 24 cm"`, `"factors of 48"`) and confirm each signature matches exactly one file per level. A single-line shell command works:
     ```bash
     SIG='put the unique signature phrase here'
     for f in \
       "Russian Math (BYOM Regular)/Grade {G}/"*/*.pptx \
       "Russian Math (BYOM Advanced)/Grade {G}/"*/*.pptx \
       /tmp/byom_work/RMT_BYOM_Grade{G}_Lesson*.pptx; do
         python -c "
     import sys
     from pptx import Presentation
     p = Presentation(sys.argv[1])
     hits = sum(1 for s in p.slides for sh in s.shapes
                if sh.has_text_frame and '$SIG' in sh.text_frame.text)
     if hits: print(hits, sys.argv[1])
     " "$f"
     done
     ```
     Any output means the signature appears there; there must be exactly one Regular hit and at most one Advanced hit (or vice versa) for each signature, per course.

---

## 4. Typography & Mathematical Typesetting

| Element | Font | Size | Style |
|---|---|---|---|
| Cover Title | `Poppins` | `40 pt` | Bold, white, tight line spacing |
| Lesson Page Title | `Poppins` | `19–22 pt` | Bold, `heading` color (never ends with a period) |
| Question Prompt (Directives) | `Poppins` / `Segoe UI` | `11.2–12 pt` | Bold, `ink` color (`#0E1B2C`) |
| Story / Olympiad Word Problems | `Segoe UI` | `11.5 pt` | Regular, `ink` color, `16 pt` line spacing |
| Sub-question Body | `Segoe UI` | `11–11.5 pt` | Regular, `ink` color |
| Algebraic Variables in Prose (`a`, `b`, `c`, `d`, `n`, `x`) | `Segoe UI` | `11.2 pt` | **Bold Italic**, `heading` color (prevents `"a dollars"` reading as an article!) |
| Math Symbols (`≠`, `Ø`, `÷`, `·`, `−`, `∈`, `∉`, `★`, `●`, `▲`, `■`, `◆`) | `Segoe UI` | Matches run | **MUST** use `Segoe UI` (or a Unicode math-complete font) so PowerPoint never renders missing-glyph tofu boxes! |
| Footers & Captions | `Segoe UI` | `8.5–9 pt` | Regular, `muted` (`#5E6B7A`) |

---

## 5. Print, Whiteboard & Anti-Slop Layout Rules

1. **White Printable Interior Canvas:** Keep 80–85% of every interior page pure `#FFFFFF` white so workbooks print cleanly with low ink usage while staying vibrant and colorful in headers, diagrams, tables, callouts, and illustrations.
2. **5mm Squared Math Scratch Grids:** Always include real squared math grid workspaces under equations, multi-step word problems, and Olympiad logic puzzles.
3. **Zero Text/Shape Collisions:** Never let explanatory text cross over diagram ovals, arrows, or borders (e.g., in Worked Example boxes, keep the text column strictly on the left `w <= 2.85 in` and place the diagram loop strictly on the right `x >= 4.00 in`).
4. **No Boxed SaaS Cards:** Do NOT wrap every problem in rounded bordered cards or shadows. Separate questions with generous whitespace and subtle `0.75 pt` horizontal hairlines (`#D4E1EC`).
5. **Zero Anti-Slop Elements:**
   - **NEVER** use em-dashes (`—`) or en-dashes (`–`) in slide headings, labels, or prompts. Use middots (`·`), hyphens (`-`), colons, or clean whitespace.
   - **NEVER** add decorative accent bars under titles or colored stripes along the left edge of callout boxes.
   - **NEVER** use monospace fonts (`Courier`, `Consolas`, `JetBrains Mono`) on math workbook pages.
   - **NEVER** leave 1-word orphan wraps on question lines or clip text past callout box edges.
   - **NEVER** use `rectRadius > 0.04` on small square shapes.

---

## 6. AI Tutor V2 Extraction Compatibility Rules

Because **AI Tutor V2** extracts questions from uploaded `.pptx` files into interactive lesson sections:
1. **100% Selectable Native Text Boxes:** Put every question number, prompt, expression, and equation in native editable PowerPoint text boxes — never flatten text into images.
2. **True Unicode Symbols:** Always use `≠`, `Ø`, `÷`, `·`, `−`, `★`, `●`, `▲`, `■`, `◆` inside text runs (never fake `"x"` for multiply, `"/"` for divide, or `"O"` for `Ø`).
3. **Explicit Target Units in Prompts:** Whenever a problem involves units (`cm`, `liters`, `stickers`, `chickens`, `flowers`, `pigs`), state the required unit explicitly inside the question sentence AND next to the answer line.
4. **Explicit Choice Labels & Multi-Choice Option Strip (`mc_options_<N>`):**
   - For visual multiple-choice problems (such as 3D cubes), explicitly list `(A, B, C, D, or E)` in the prompt text and keep the artwork sharp and clearly labeled.
   - **Multi-choice option strip:**
     - Wrap the row of shapes + `(A)(B)(C)(D)(E)` labels in a group shape named `mc_options_<N>` (`N` = problem number).
     - Leave at least `0.3"` of white space above the shapes (below the question text) and below the letters.
     - Keep all shapes on ONE row.
5. **Complete Teacher Answer Keys in Speaker Notes (Exact Format + Missing Answer Solver + Russian Support):**
   - Every single slide MUST include complete, verified answers for ALL problems on that slide inside its **Speaker Notes**.
   - If the user provides a separate **Russian answer key** (file or text), read and translate it accurately into English and map each answer to the right renumbered problem.
   - If any problem's answer is missing from the original notes/key, **solve and double-check it yourself** — NEVER leave an answer blank or write `"missing"`.
   - Format every slide's Speaker Notes cleanly as one numbered answer per line:
     ```
     #1: 3
     #2: A
     #3: 1000 meters.
     #4a: 7
     #4b: 26
     ```

---

## 7. Mandatory Pre-Delivery QA Checklist (Run Before Shipping Any Lesson)

Before marking any generated lesson complete, Claude Code MUST verify:
- [ ] Built from the official Regular or Advanced US Letter (`8.5 × 11 in`) Master Template.
- [ ] Passed Step 5 structural + text QA and Step 6 full-page visual QA on EVERY slide (`1020 × 1320` PNG).
- [ ] **Visual richness check:** Cover keeps the colored top-right level pill, colored eyebrow, and colored shapes; tables have colored primary/secondary headers; Euler-Venn loops have colored strokes, subtle tints, and filled letter badges; all original illustrations from `orig_images/` were embedded cleanly (zero `"G1 ball"` text downgrades!).
- [ ] **Zero overlaps/clipping:** No text crosses over diagram loops, callout box edges, or footer hairlines.
- [ ] Zero occurrences of `"Classwork"` or `"Check your knowledge"` on any slide (classwork is implicit). Exactly one `HOMEWORK` title bar in each lesson's book, at the dedicated Homework-section page break.
- [ ] Zero em-dashes (`—`) or en-dashes (`–`) anywhere on any slide.
- [ ] All standard question badges use ONE consistent book color; all `a–e` sub-badges use ONE consistent tint; only `*` hard challenges use the challenge highlight.
- [ ] Every single math calculation, set equality, unit conversion, and Speaker Notes answer key independently double-checked.
