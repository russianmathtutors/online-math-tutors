"""Extract per-problem answer/guidance text from a Peterson methodology PDF.

Peterson's methodological_recommendations_grade_N.pdf is structured as:
    Урок 1  <topic>
      <general guidance ...>
      № 1—3  <context>
      № 1, стр. 3.
      <guidance for problem 1>
      № 2, стр. 3.
      <guidance for problem 2>
      ...
      Ответ: <explicit answer, when applicable>

This script slices by Урок, then within a lesson slices by first-occurrence of
each `№ N` marker. The resulting per-problem Russian text can then be translated
to English and attached as `answer_notes:` on the matching YAML problem.

Usage:
    python methodology_to_answers.py <pdf> --lesson N [--list-lessons] > chunks.json

Output format (JSON):
    {
      "lesson": N,
      "urok_title": "...",
      "problems": {
        "1": "<raw russian text for problem 1>",
        "2": "...",
        ...
      }
    }
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path


def _pdf_text(pdf_path):
    """Extract text from a Peterson PDF, with char-level cp1251-misdecoded
    byte recovery (some older PDFs like the G1 ГДЗ store Cyrillic as cp1251
    bytes that pdftotext surfaces as Latin-1 codepoints 0x80–0xFF).

    If a sibling `<pdf-stem>_ocr.txt` exists next to the PDF, it is used
    instead (prepared via tools/ocr_methodology.py for scanned PDFs)."""
    p = Path(pdf_path)
    sidecar = p.with_suffix('').with_name(p.stem + '_ocr.txt')
    if sidecar.exists():
        return sidecar.read_text(encoding='utf-8')
    r = subprocess.run(['pdftotext', '-layout', str(pdf_path), '-'],
                       check=True, capture_output=True, text=True)
    s = r.stdout
    # Heuristic: if more than a few % of chars are in 0x80–0xFF, rebuild.
    hi_count = sum(1 for c in s if 0x80 <= ord(c) <= 0xFF)
    if hi_count > 200:
        out = []
        for c in s:
            o = ord(c)
            if 0x80 <= o <= 0xFF:
                try:
                    out.append(bytes([o]).decode('cp1251'))
                except Exception:
                    out.append(c)
            else:
                out.append(c)
        s = ''.join(out)
    return s


# Per-source section marker. Default: `Урок N` (G2-G7 Peterson methodology).
# K Igralochka uses `Занятие N` instead. Override via CLI.
DEFAULT_SECTION_RE = r'Урок\s+(\d+)'


def _slice_urok(txt, lesson_n, section_re=DEFAULT_SECTION_RE):
    """Return the text of the lesson_n'th section.

    If `section_re` contains a capturing group of digits, the digit value
    identifies the section. If it has no group (e.g. "ТЕМА:"), sections are
    numbered 1, 2, 3, ... in order of occurrence. This lets scanned sources
    where section numbers are lost to OCR still be addressed by sequence."""
    matches = list(re.finditer(section_re, txt, re.MULTILINE))
    has_group = bool(re.compile(section_re).groups)
    heads = []
    for seq, m in enumerate(matches, 1):
        if has_group:
            try:
                n = int(m.group(1))
            except Exception:
                continue
        else:
            n = seq
        heads.append((m.start(), n))
    for i, (s, n) in enumerate(heads):
        if n == lesson_n:
            e = heads[i + 1][0] if i + 1 < len(heads) else len(txt)
            return txt[s:e]
    return None


def _per_problem_chunks(section_txt):
    """Within a Урок section, slice text by first-occurrence of each № N
    marker. Returns {problem_num: chunk_text}.

    Rules:
    - Only the FIRST occurrence of each `№ N` opens a chunk (later references
      inside the chunk stay in the chunk).
    - A chunk ends where the next NEW problem number opens.
    - We skip range heads like `№ 1—9` (those are intros, not problem entries).
    """
    matches = list(re.finditer(r'№\s*(\d+)(?!\s*[—–-]\s*\d)', section_txt))
    seen = set()
    firsts = []
    for m in matches:
        n = int(m.group(1))
        if n in seen:
            continue
        seen.add(n)
        firsts.append((n, m.start()))
    firsts.sort(key=lambda t: t[1])
    out = {}
    for i, (n, s) in enumerate(firsts):
        e = firsts[i + 1][1] if i + 1 < len(firsts) else len(section_txt)
        chunk = section_txt[s:e].strip()
        chunk = re.sub(r'\n\s*\d{2,3}\s*\n', '\n', chunk)  # strip page nums
        chunk = re.sub(r'[ \t]+', ' ', chunk)
        chunk = re.sub(r' *\n', '\n', chunk)
        chunk = re.sub(r'\n{3,}', '\n\n', chunk)
        out[str(n)] = chunk.strip()
    return out


def _urok_title(section_txt):
    # First line: "Урок N  <title>"
    m = re.match(r'Урок\s+\d+\s+(.+)', section_txt.strip())
    if m:
        return m.group(1).strip()
    return ''


def extract(pdf_path, lesson_n, section_re=DEFAULT_SECTION_RE):
    txt = _pdf_text(pdf_path)
    section = _slice_urok(txt, lesson_n, section_re)
    if section is None:
        raise SystemExit(f'Section {lesson_n} not found in {pdf_path}')
    return {
        'lesson': lesson_n,
        'urok_title': _urok_title(section),
        'problems': _per_problem_chunks(section),
    }


def list_lessons(pdf_path, section_re=DEFAULT_SECTION_RE):
    txt = _pdf_text(pdf_path)
    has_group = bool(re.compile(section_re).groups)
    heads = []
    for seq, m in enumerate(re.finditer(section_re, txt, re.MULTILINE), 1):
        if has_group:
            try:
                n = int(m.group(1))
            except Exception:
                continue
        else:
            n = seq
        heads.append((n, m.start()))
    seen = set()
    rows = []
    for n, s in heads:
        if n in seen:
            continue
        seen.add(n)
        line = txt[s:s + 120].split('\n', 1)[0]
        title = re.sub(r'Урок\s+\d+\s*', '', line).strip()
        rows.append((n, title))
    rows.sort()
    return rows


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf')
    ap.add_argument('--lesson', type=int)
    ap.add_argument('--list-lessons', action='store_true')
    ap.add_argument('--section-regex', default=DEFAULT_SECTION_RE,
                    help='Regex matching section heads (default: "Урок N"). '
                         'K Igralochka uses "Занятие N".')
    args = ap.parse_args()
    if args.list_lessons:
        for n, t in list_lessons(args.pdf, args.section_regex):
            print(f'{n}: {t}')
        sys.exit(0)
    if args.lesson is None:
        sys.exit('--lesson is required (or use --list-lessons)')
    data = extract(args.pdf, args.lesson, args.section_regex)
    json.dump(data, sys.stdout, ensure_ascii=False, indent=2)
    print()
