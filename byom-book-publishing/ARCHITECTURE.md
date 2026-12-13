# BYOM Workbook Publishing — Architecture Options

**Status:** decision sketch · not yet implemented
**Date:** 2026-12-13
**Audience:** repo maintainer (Alexander) + any future Claude session

The current pipeline (see `CLAUDE_WORKBOOK_DESIGN_RULES.md` + `/Users/rmt/git/yocoach/scripts/byom-workbook-builder/`) is a **prose runbook that Claude follows with python-pptx helpers**. It works and is now well-tuned, but each batch burns 10k–20k lines of Claude context on authoring near-identical build scripts. Two architectural shifts could change that cost profile materially. This doc sketches both so you can decide before committing to an implementation.

---

## Approach A — Structured Lesson Format (YAML + renderer)

### What it is

Each lesson lives as a `grade{G}_lesson{L}.yaml` file containing only **content**: problems, answers, difficulty tags, visual hints. A single `render_lesson.py` reads the YAML and emits both Regular and Advanced `.pptx` via `byom_helpers.py` + a small layout engine. The per-lesson Python script disappears.

### Example — the same Lesson 1 Problem 1 in both formats

**Today (python, ~45 lines):**

```python
# in build_grade3_lesson1.py::build_page1
add_qbadge(s, 0.65, 3.74, "1", palette)
add_text(s, 1.15, 3.70, 6.60, 0.56,
         "Write a collective name (a set of …) for each group of objects:",
         font=FONT_BODY, size=11.5, color=palette["ink"])
items = [
    ("Stamps on a page",  "stamps"),
    ("Pencils in a jar",  "pencils"),
    ("Birds in the sky",  "birds"),
    ("Cups and saucers",  "cups  (tea set)"),
    ("Flowers in a vase", "flowers"),
    ("Cows in a field",   "cows"),
]
for i, (label, _hint) in enumerate(items):
    col = i % 2; row = i // 2
    x = 1.15 + col * 3.40
    y = 4.32 + row * 0.44
    add_sub_badge(s, x, y, "abcdef"[i], palette)
    add_text(s, x + 0.36, y - 0.02, 1.70, 0.30, label,
             font=FONT_BODY, size=10.5, color=palette["ink"])
    add_text(s, x + 2.08, y - 0.02, 0.9, 0.30, "a set of",
             font=FONT_BODY, size=10.5, bold=True, color=palette["heading"])
    add_dashed_blank(s, x + 2.95, y + 0.02, 0.4, 0.28, palette["inputBorder"])
# plus speaker notes string somewhere else...
```

**Proposed YAML (~14 lines):**

```yaml
- type: problem
  number: 1
  difficulty: core           # core → both levels; easy → Regular only; hard → Advanced only
  prompt: Write a collective name (a set of …) for each group of objects
  layout: two_col_fill_blank # 2 cols × N rows, each: label, "a set of", blank
  subs:
    - { label: "Stamps on a page",  answer: stamps }
    - { label: "Pencils in a jar",  answer: pencils }
    - { label: "Birds in the sky",  answer: birds  }
    - { label: "Cups and saucers",  answer: cups (tea set) }
    - { label: "Flowers in a vase", answer: flowers }
    - { label: "Cows in a field",   answer: cows }
```

### What Claude's job becomes

Instead of writing 200–400 lines of Python per lesson, Claude writes the YAML (~60–150 lines) from the original pptx + the syllabus topic + `ai-tutor-methodology.txt`. The YAML is the deliverable; renderer+linter handles everything else.

### What has to be built (realistic 1–2 days)

1. **YAML schema + validator** — pydantic/jsonschema definitions for `page`, `block`, `problem`, `key_definition`, `warmup`, `venn_diagram`, `cover`, etc. (~400 lines).
2. **Layout engine** — a `VerticalStack` that auto-positions blocks top-to-bottom per page, respecting the Section-5 spacing rules automatically. Removes most hand-tuned y-coordinates. (~300 lines).
3. **Block renderers** — one per block type, each ~20–50 lines, calling existing `byom_helpers` primitives (~600 lines total for the 8–10 common block types).
4. **`render_lesson.py`** — CLI that reads YAML, filters by level (Regular drops `difficulty: hard`, Advanced drops `difficulty: easy`), tightens Core blocks for Advanced (shorter headlines etc.), paginates, saves both pptx. (~200 lines).
5. **Migration**: convert the three Grade 3 lesson Python scripts we already have into YAML as reference specimens. One day of focused work.

### When this wins

- You're going to author many more lessons (≥ 20) and want the per-lesson cost low.
- You want non-programmers (teachers, editors) able to tweak content without reading Python.
- You want the duplicate-check and difficulty-rebalance to be pure data operations (`grep`, `jq`, SQL-style filters on the YAML tree).

### When this doesn't help

- You're doing one more batch and then shipping.
- Each lesson needs heavily custom visual elements that would blow out the schema anyway.
- You'd rather keep code-as-truth so there's no YAML-vs-python drift.

### Risks

- **Schema escape hatches**: some pages WILL need custom shapes (e.g., Grade 3 Lesson 4's four-berry Venn panel from the polished reference). The YAML needs an `inline_python: |` or `custom_block: name` escape, which erodes the "pure data" benefit if overused.
- **Layout engine edge cases**: the current hand-tuned layouts work precisely because they're hand-tuned. A general engine will produce slightly less dense pages than the hand-authored ones on average.

---

## Approach B — End-to-end Pipeline (CLI, Claude as reviewer)

### What it is

A single command line encapsulates the entire runbook. Claude's role shrinks from "write everything" to "review the output + handle creative decisions" (which problems are Core/Easy/Hard, which Hard problems move to a different lesson's Advanced for topical fit).

```bash
$ byom-build --grade 3 --lessons 4,5,6,7
Step 0: lookup grade pedagogy ................. 0.1s
Step 1: venv + working dir .................... 0.3s
Step 2: inspect 4 originals (dump + images) ... 2.1s
Step 3: load classifications from
        ai-tutor-difficulty.csv ............... 0.0s
Step 3b: author 4 lesson YAMLs (sub-agents) ... 3m 20s   [Claude writes YAML]
Step 3.5: lint yaml + build scripts ........... 0.4s
Step 4: render 8 pptx (parallel, -P4) ......... 23s
Step 4b: generate 8 montages .................. 4s
Step 5: structural + text QA (python) ......... 0.6s
Step 6: cross-batch duplicate check ........... 0.9s
Step 7: deliver to canonical output paths ..... 0.1s

Open for review:
  /tmp/byom_work/montages/*.png     ← scan these first
  /tmp/byom_work/*.pptx             ← open in PPT if needed

Next step (your call):
  byom-build --accept       # copies to byom-book-publishing/ outputs + stages git
  byom-build --reject       # discards /tmp/byom_work
```

### What Claude's job becomes

- **Step 3b** is still Claude (authoring YAML per lesson, parallelized via sub-agents per the existing rule).
- **Review the montages** after the pipeline finishes, flag pages that need fixing, iterate on the YAML.
- **Handle creative calls**: Core/Easy/Hard reclassification, Hard-problem redistribution across Advanced lessons for topical fit (when `ai-tutor-difficulty.csv` is unopinionated).
- **Everything else** (inspect, lint, render, montage, QA, deliver) runs without Claude in the loop.

### What has to be built (realistic 3–5 days)

1. **Approach A as a prerequisite** (YAML + renderer + layout engine). You're not skipping it.
2. **`byom-build` CLI** (~500 lines Python) orchestrating:
   - Working directory setup with cache keys (skip Step 2 if originals haven't changed; skip Step 4 if YAML hasn't changed).
   - Sub-agent spawning for Step 3b (invoke via `claude-sdk` or shell out; monitor token usage).
   - Parallel render via `concurrent.futures` or `xargs -P`.
   - Duplicate check as a real script, not a shell one-liner.
   - Accept/reject commit flow.
3. **`ai-tutor-difficulty.csv`** — one row per original problem per grade, tagged Core/Easy/Hard, with optional notes. Seeded by hand for Grade 3 Lessons 1–50 first; grades 1–2 and 4–8 as you need them.
4. **CI hook**: optional. `byom-build --dry-run` runs the whole pipeline in a GitHub Action on every PR so rules changes are validated against known-good content without Claude.

### When this wins

- You're going to run many more batches (≥ 5) over the next year and want each batch to be <5 minutes of Claude time + N minutes of your review.
- You want the run reproducible — same inputs always give the same output. No "Claude decided to word it slightly differently this time."
- You want the design rules to be enforced by code, not by Claude re-reading the md each session.
- You want to run batches without Claude (e.g., a routine re-render after rules update).

### When this doesn't help

- You're uncomfortable with the determinism loss on creative calls. Pipeline-driven means Claude's "taste" surfaces only in explicit review, not implicitly in every line of a build script.
- You want the pptx-level control for one-off beautiful lessons that the schema can't express.
- You expect the design rules to churn significantly over the next few months — code is harder to iterate on than prose.

### Risks

- **YAML-authoring is still the bottleneck** — the big Claude cost per lesson is deciding problem text, answer-key math, Core/Easy/Hard calls. Shelling out the deterministic steps only trims 20–30% of a run's Claude cost.
- **Cache invalidation** — the content/code dependency graph is non-trivial; a changed helper might require re-rendering all lessons. Needs a good `--no-cache` flag.
- **Sub-agent orchestration** — spawning Claude sub-agents from a Python CLI requires picking an SDK path (`anthropic` Python client with the Agent-SDK bits) and handling retries, token budgets, etc. Nontrivial.

---

## Side-by-side comparison

| Dimension | Today (prose runbook) | Approach A (YAML + renderer) | Approach B (end-to-end pipeline) |
|---|---|---|---|
| **Per-batch Claude context** | 10–20k lines code + prose | 3–6k lines YAML | 1–2k lines (Claude writes YAML + reviews montage) |
| **Per-lesson authoring time** | 20–40 min of Claude time | 5–10 min | same as A (still authored by Claude) |
| **Determinism** | low (Claude re-interprets rules each time) | medium (schema constrains output) | high (pipeline guarantees shape) |
| **Teacher-editable content** | no (python) | yes (YAML) | yes (YAML) |
| **Hand-tuned beauty** | highest | medium (depends on escape hatches) | medium |
| **Upfront build cost** | 0 (done) | 1–2 days | 3–5 days (includes A) |
| **Rules-change cost** | edit md | edit md + possibly schema | edit md + schema + pipeline code |
| **Cross-batch idempotency / re-render** | manual | semi-automated | fully automated |
| **Linter can enforce rules** | some | most | all |
| **Non-Claude invocation** | no | partial | yes |

---

## Suggested migration path (if you say yes)

Regardless of A or B, the path starts the same:

1. **Pick one existing lesson** (say Grade 3 Lesson 1) and hand-author its YAML as the schema's first citizen. Iterate until `render_lesson.py grade3_lesson1.yaml` produces output byte-identical to the current `.pptx` (or within acceptable rounding).
2. **Author the layout engine** against that one YAML. Resist generality; just make this one lesson render.
3. **Port Lessons 2 and 3** to shake out schema omissions.
4. **Decision point**: stop at A, or build B on top?
5. If B: add CLI, parallelism, cache, sub-agent orchestration, CI hook.

Steps 1–3 are ~1–2 focused days and give you Approach A standalone. Step 5 is another 2–3 days on top.

---

## My recommendation

**Approach A first, then decide on B after it's running.** Specifically:

- A has clear independent value — even without B, YAML authoring is noticeably faster and cleaner, and every YAML file is inherently a good spec for B if/when you build it.
- B's main benefit (full determinism, non-Claude runs) is only valuable at scale — ≥ 10 batches per year, or a CI setup where rules changes trigger full re-render.
- A's main risk (schema escape hatches eroding purity) is worth paying because the alternative is per-lesson python which is strictly worse on readability and editability.

If a month after shipping A you find yourself running batches often enough that the orchestration cost hurts, add B then. If you don't, A alone was still worth it.

### Concrete first commit (if you green-light)

- `schemas/lesson.yaml.schema.json` — JSON schema for the lesson YAML.
- `/Users/rmt/git/yocoach/scripts/byom-workbook-builder/render_lesson.py` — the renderer.
- `/Users/rmt/git/yocoach/scripts/byom-workbook-builder/layout.py` — the vertical-stack layout engine.
- `byom-book-publishing/lessons/grade3_lesson1.yaml` — reference YAML, round-trippable to current Lesson 1 pptx.
- `CLAUDE_WORKBOOK_DESIGN_RULES.md` — add a new Step 3-alt describing YAML authoring; keep Step 3 python path as fallback.

Estimated: 1 day for the minimum viable renderer that round-trips Grade 3 Lesson 1 Regular + Advanced. 1 more day to support Lessons 2 and 3.
