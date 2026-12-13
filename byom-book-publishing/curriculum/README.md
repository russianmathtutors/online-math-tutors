# Russian Math Tutors — Curriculum

Approved per-grade syllabi for the Build Your Own Math (BYOM) program. Each grade is 72 lessons, targeting a 30–45 minute class × roughly 36 weeks of instruction × 1–2 lessons per week per student.

**Positioning**: half a grade to one grade ahead of US public schools, pulling back from Peterson's over-acceleration at the top grades. Zero Peterson material dropped — any Peterson lesson not in a given grade is shifted forward to the next grade, not deleted.

## Design inputs

- **Peterson syllabi** (source of truth for the content): `/byom-book-publishing/ai-tutor-syllabi.txt`, derived from the PDFs in `/byom-book-publishing/syllabi/`.
- **Peterson pedagogical framing** (voice, methodology, what's new at each grade): `/byom-book-publishing/ai-tutor-methodology.txt`.
- **US grade-level reference** (calibration): [IXL math skill trees](https://www.ixl.com/math), pulled per-grade and cross-referenced against each Peterson lesson.

## Syllabi

| Grade | Status | File |
|---|---|---|
| Kindergarten | **approved** 2026-12-13 | [`kindergarten.md`](./kindergarten.md) |
| Grade 1 | **approved** 2026-12-13 | [`grade-1.md`](./grade-1.md) |
| Grade 2 | **approved** 2026-12-13 | [`grade-2.md`](./grade-2.md) |
| Grade 3 | **approved** 2026-12-13 (revised for Option C) | [`grade-3.md`](./grade-3.md) |
| Grade 4 | **proposed** 2026-12-13 (pending review) | [`grade-4.md`](./grade-4.md) |
| Grade 5 | **proposed** 2026-12-13 (pending review) | [`grade-5.md`](./grade-5.md) |
| Grade 6 | **proposed** 2026-12-13 (pending review) | [`grade-6.md`](./grade-6.md) |
| Grade 7 | **proposed** 2026-12-13 (pending review) | [`grade-7.md`](./grade-7.md) |
| Grade 8 | **proposed** 2026-12-13 (pending review) | [`grade-8.md`](./grade-8.md) |
| Grade 9 | **proposed** 2026-12-13 (pending review) | [`grade-9.md`](./grade-9.md) |
| Grade 10 | **proposed** 2026-12-13 (pending review) | [`grade-10.md`](./grade-10.md) |

## Conventions used across all per-grade files

- **Our K / Our G1 / …** — the lesson number in our approved syllabus.
- **Peterson K / G1 / …** — the lesson number in the source Peterson syllabus.
- **IXL K § `<letter>`** — US-scope cross-reference to a section letter on the matching IXL grade page.
- **IXL G1 / G2 / …** — a topic that IXL places at the named higher grade (= Peterson enrichment ahead of US schedule = our differentiation).
- **shifted → G<n>** — this Peterson lesson moves to grade `n` instead of staying in the source grade.
- **authored** — this lesson has no Peterson source; it is new content we author in Peterson's style for grades or placements Peterson doesn't cover.

## Web-page-ready

Each per-grade file is standalone markdown designed to convert cleanly to an HTML/web page (pure headings + tables, no custom syntax). Can be dropped into any static-site generator or published directly.
