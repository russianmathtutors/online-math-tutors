Prompt for AI: You are developing new vertical US Letter pptx workbooks from our old pptx workbooks which are in landscape format. The transformation will take place according to the rules below. You will use the Regular and Advanced master template pptx files found in the same folder as this file. So:

INPUT:
This file CLAUDE_WORKBOOK_DESIGN_RULES.md
RMT_BYOM_Regular_Master_Template.pptx
RMT_BYOM_Advanced_Master_Template.pptx
Grade 3_Lesson 3_Equal sets, empty sets (Regular).pptx (visual reference for colors, rich diagrams, spacing, and polish)
Grade 3_Lesson 3_Equal sets, empty sets (Advanced).pptx (visual reference for colors, rich diagrams, spacing, and polish)
Original pptx file(s) -> ALWAYS prompt the user for the absolute path(s) with a plain open-ended free-text question. Accept either ONE path or MULTIPLE paths (a few lessons at a time, e.g., 2 to 5 related lessons). DO NOT offer a multiple-choice list, DO NOT guess from files already sitting in the folder, DO NOT suggest the master templates or any previously-processed file as candidates. The user will paste the path(s). Just ask: "What is the absolute path (or paths, one per line) to the original landscape pptx lesson file(s)? (Optional: you can also paste a path to a Russian answer key file, or press enter to skip.)" and wait.

Optional Russian Answer Key -> If the user provides a Russian answer key file (or pasted Russian answer text), read and translate the answers accurately into English and match them to the corresponding problems. If any answers are missing (or no separate answer key is provided), solve and double-check the missing math problems yourself so ZERO answers are missing.

OUTPUT:
For N input lessons, generate 2 × N separate vertical US Letter pptx files (one Regular and one Advanced for EACH lesson), each with speaker notes containing complete verified answers in this exact clean format:
#1: 3
#2: A
#3: 1000 meters.
(For multi-part problems use `#4a: 7`, `#4b: 26`, etc., with one answer per line.)
(For example: 1 input lesson -> 2 pptx files; 3 input lessons -> 6 pptx files: 3 Regular + 3 Advanced.)
When multiple lessons are provided together, analyze ALL problems across those lessons and sort them by difficulty:
- Core concepts & foundational visual examples -> included in both levels (concise in Advanced).
- Standard / easy drills -> placed in Regular.
- Hard, multi-step, `*` star challenges, and Olympiad puzzles -> pulled into Advanced (replacing repetitive easy drills so Advanced is genuinely more challenging, not just Regular + 1 extra page).
Keep all math symbols, original illustrations/images, vivid brand colors, and answers accurate, and visually check every page before finishing.

---

## RUNBOOK (self-contained — do not ask the user how to do these steps)

**Reusable scripts live at:** `/Users/rmt/git/yocoach/scripts/byom-workbook-builder/`
- `pptx_dump.py <path>` — dumps per-slide shapes/text/images/notes as JSON to stdout.
- `extract_images.py <src.pptx> <outdir>` — writes every embedded image to disk.
- `build_grade3_lesson4.py` — reference generator. Clone and rename for each new lesson; the helpers (palettes, `add_qbadge`, `add_sub_badge`, `add_rule_box`, `add_dashed_blank`, `add_grid`, `add_venn_loop`, `add_chrome`, `set_notes`) are reusable, **BUT make sure your helpers enforce the vivid color rules in Section 2** (colored cover pill + colored cover shapes, colored Venn strokes + subtle tints + filled letter rim badges, colored table headers, and real embedded images from `orig_images/`).

**Step 1 — Working directory + venv.** Do all intermediate work in `/tmp/byom_work/` (not in the Print folder, not in the git repo).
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

**Step 2 — Inspect sources.** Dump the original file(s) and both masters so you know slide dimensions, layouts, embedded images, speaker notes, and existing chrome.
```bash
python pptx_dump.py original.pptx         > original_dump.json
python pptx_dump.py regular_master.pptx   > reg_dump.json
python pptx_dump.py advanced_master.pptx  > adv_dump.json
python extract_images.py original.pptx orig_images/ > orig_images.manifest.tsv
```
Read each JSON and inspect `orig_images/`!
- The masters ship with sample slides on each layout — those are visual design examples (including colored covers, colored tables, and colored diagrams), not placeholder content to keep.
- The chrome (logo, "Build Your Own Math" header, REGULAR/ADVANCED pill, top/bottom hairlines) is already on the layout itself, so a new slide using the layout inherits it.
- The per-slide items you must add on each interior page are: lesson edge tab (top-right), footer line (`Russian Math Tutors · Build Your Own Math · Grade G ({Regular|Advanced}) · Lesson L: Topic`), and page number (flush right).
- **ALWAYS check `orig_images/`** and embed real original artwork (kids/girls, cubes, vases, gems, berries, function rules, geometric figures) into the new vertical slides instead of replacing pictures with plain text!

**Step 3 — Author a `build_gradeG_lessonL.py`.** Copy the reference generator and apply all Section 2 color & artwork rules:
- Lesson constants at the top (`LESSON_NUM`, `LESSON_TITLE`, `FOOTER_SUFFIX`).
- Per-page `build_*` functions with the new content, using vivid colored diagrams (`add_venn_loop` with colored primary/secondary strokes + subtle tint fill + filled colored letter badge), colored table headers, real images from `orig_images/`, 5 mm scratch grids, and clean spacing.
- Always call `set_notes(slide, "...")` on every slide with a step-by-step answer key.
- When processing multiple lessons together, sort problems into Core (both), Easy/Standard (Regular), and Hard / `*` Challenges (Advanced), using `add_qbadge(..., challenge=True)` for the gold-on-navy `*` badge.

Then remove the template sample slides at the top of `build()`:
```python
while len(pres.slides) > 0:
    rm_slide(pres, 0)
```

**Step 4 — Build + render.**
```bash
python build_gradeG_lessonL.py .
rm -f renders_reg/*.pdf renders_reg/*.png renders_adv/*.pdf renders_adv/*.png
mkdir -p renders_reg renders_adv
soffice --headless --convert-to pdf --outdir renders_reg RMT_BYOM_Grade{G}_Lesson{L}_{Topic}_Regular.pptx
soffice --headless --convert-to pdf --outdir renders_adv RMT_BYOM_Grade{G}_Lesson{L}_{Topic}_Advanced.pptx
pdftoppm -png -r 120 renders_reg/*.pdf renders_reg/reg   # 120 dpi × 8.5" = 1020 px wide (matches QA spec)
pdftoppm -png -r 120 renders_adv/*.pdf renders_adv/adv
```
`soffice` is `/opt/homebrew/bin/soffice` (also `/Applications/LibreOffice.app/Contents/MacOS/soffice`). `pdftoppm` ships with poppler.

**Step 5 — Structural + text QA.** Re-load both pptx, confirm slide count and canvas size, and scan for forbidden strings before looking at pixels.
```python
from pptx import Presentation
for path in ["..._Regular.pptx", "..._Advanced.pptx"]:
    p = Presentation(path)
    blob = "\n".join(sh.text_frame.text for s in p.slides for sh in s.shapes if sh.has_text_frame)
    assert "Homework"   not in blob
    assert "Classwork"  not in blob
    assert "—"     not in blob   # em-dash
    assert "–"     not in blob   # en-dash
    assert "⚽"     not in blob   # font-missing glyph on Mac renders as a tofu/black dot
    assert "\U0001F337" not in blob   # 🌷 — same
    assert p.slide_width.inches == 8.5 and p.slide_height.inches == 11.0
    for s in p.slides:
        assert s.notes_slide.notes_text_frame.text.strip(), "every slide needs a speaker-notes answer key"
```

**Step 6 — Visual QA on EVERY page.** Use the Read tool on each `renders_reg/reg-N.png` and `renders_adv/adv-N.png` (not a sample — every page). Specifically watch for:
- **Cover richness & contrast.** Cover MUST keep the top-right colored level pill (`REGULAR` in `#2EE092` / `ADVANCED` in `#FFC83D`), colored `BUILD YOUR OWN MATH` eyebrow, white main title, and vivid colored cover shapes (cyan/emerald/gold/coral) — NEVER plain white wireframes or dark text on dark cover!
- **Colorless wireframes.** Tables MUST have colored primary/secondary headers + tinted data rows; Euler-Venn loops MUST have colored strokes (`1.75–2 pt`), subtle colored fills, and filled colored letter badges (`A`, `B`, `C`) — NEVER dull black-and-white outlines!
- **Missing original artwork.** Verify all pictures extracted into `orig_images/` were embedded cleanly (NEVER replaced with plain text like `G1 ball`, `G2 ball`).
- **Title clipped.** A 22pt bold Poppins title in a 0.50"-tall box wraps to a 2nd line and gets hidden by the next element. Give the title ≥ 0.54" and ≤ 5.10" width, drop the "Lesson N:" prefix (edge tab already shows it).
- **Body text colliding with a right-side diagram.** When a page or Worked Example has a right-column diagram at x ≥ 4.00" (or x ≥ 6.15"), keep the left text box strictly clear of the loop edge!
- **Blank-answer cells overlapping a diagram.** Same rule for 6-blank grids; shrink per-column width to ≤ 1.40".
- **Emoji fallback glyphs.** Segoe UI on Mac has no soccer-ball / tulip — never use raw emojis in text boxes (use extracted images from `orig_images/` or crisp vector shapes instead).
- **Missing speaker notes.** Every slide needs a complete step-by-step answer key in notes.
- **Any em/en dash sneaking into "scratch work for problems 2–3:" style ranges** — write "2 and 3" or "2 to 6" instead.

Repeat Step 4 → Step 6 until every page passes. Do not skip pages — the specific bugs above were all found by inspecting pages that "looked fine" on the previous page.

**Step 7 — Deliver.** Copy the final pptx files into `/Users/rmt/Documents/RMT/Print/` with their canonical names (`RMT_BYOM_Grade{G}_Lesson{L}_{Topic}_Regular.pptx` and `..._Advanced.pptx`), then report the absolute paths and a one-line QA summary to the user. Do not commit to git unless explicitly asked.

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
| **Safe Content Margins** | Left `x = 0.65 in` (binding clearance), Right edge `x = 7.75 in` (`width = 7.10 in`) |
| **Header Chrome (Master)** | Top-left official RMT thick logo (`0.65, 0.36`), `"Build Your Own Math"` brand text, top-right level badge (`REGULAR` or `ADVANCED`), hairline at `y = 0.84 in`, plus clean top running index on every interior page: `Grade G, Lesson L: <lesson-title>` |
| **Book / Chapter Structure** | **1 Book Cover per Grade** (`Grade G Regular` / `Grade G Advanced` — NOT a dark full-page cover before every lesson inside a full grade book). Every new lesson/chapter starts on a clean white page with a structured centered textbook heading banner (`Lesson L: <lesson-title>` flanked by crisp horizontal rules) and framed topic bar below. |
| **Outer Lesson Edge Tab** | Top-right edge marker `x = 7.94, y = 0.39, w = 0.56, h = 0.96` showing `LESSON` + lesson number |
| **Footer Chrome** | Hairline at `y = 10.30 in`; footer text at `y = 10.40 in`: `Russian Math Tutors · Build Your Own Math · Grade X (Regular|Advanced) · Lesson Y: Topic`; page number flush right at `x = 7.15..7.75` |
| **Slide Layouts** | `BYOM Regular Cover`, `BYOM Regular Page`, `BYOM Regular Blank` (and `Advanced` equivalents) |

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

1. **NO `"Homework"` or `"Classwork"` labels anywhere!**
   - Teachers decide which problems are done in class vs. assigned for home practice.
   - Number all problems in one continuous sequence per lesson (`1, 2, 3, ...`).
2. **Mandatory `"Build Your Own Math"` branding:**
   - Must appear clearly on every Cover (`BUILD YOUR OWN MATH`), every interior page header (`Build Your Own Math`), and every footer (`Russian Math Tutors · Build Your Own Math · ...`).
3. **ALWAYS Extract & Reuse Original Illustrations (NEVER Downgrade to Plain Text!):**
   - Inspect `orig_images/` extracted in Step 2 BEFORE designing slides.
   - Whenever the original slide has meaningful artwork (kids/girls with balls & flowers, 3D cubes, flower vases, sapphires/rubies, fruit/berries, function machines, number lines, geometric figures, or formula images), **embed the real image from `orig_images/` cleanly on the vertical page** (removing ugly white boxes if needed).
   - **NEVER** replace an original picture with text placeholders like `"G1 ball, G2 ball"` or `"Use the rule your teacher shows on the board"`!
4. **Regular vs. Advanced Multi-Lesson Content Split:**
   - When given **multiple lessons at a time** (e.g., 2 to 5 lessons in one unit), first classify every problem across the batch into **Core** (key definitions & visual proofs), **Easy/Standard** (guided practice, routine equations, basic drills), and **Hard / `*` Challenge** (multi-step word problems, logic puzzles, `*` questions, spatial reasoning).
   - **Regular** keeps Core definitions + Easy/Standard practice + accessible puzzles.
   - **Advanced** keeps Core definitions (tighter), drops repetitive easy drills, and fills those slots with the Hard / `*` Challenge problems pulled across the batch (marking hard problems with the gold `*` badge) so Regular and Advanced genuinely differ in difficulty as well as color.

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
- [ ] Zero occurrences of `"Homework"` or `"Classwork"` anywhere on any slide.
- [ ] Zero em-dashes (`—`) or en-dashes (`–`) anywhere on any slide.
- [ ] All standard question badges use ONE consistent book color; all `a–e` sub-badges use ONE consistent tint; only `*` hard challenges use the challenge highlight.
- [ ] Every single math calculation, set equality, unit conversion, and Speaker Notes answer key independently double-checked.
