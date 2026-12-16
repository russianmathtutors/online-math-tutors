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
    r = subprocess.run(['pdftotext', '-layout', str(pdf_path), '-'],
                       check=True, capture_output=True, text=True)
    return r.stdout


def _slice_urok(txt, lesson_n):
    heads = [(m.start(), int(m.group(1)), m.group())
             for m in re.finditer(r'Урок\s+(\d+)', txt)]
    # First occurrence of the requested Урок N as a section head
    for i, (s, n, _) in enumerate(heads):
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


def extract(pdf_path, lesson_n):
    txt = _pdf_text(pdf_path)
    section = _slice_urok(txt, lesson_n)
    if section is None:
        raise SystemExit(f'Урок {lesson_n} not found in {pdf_path}')
    return {
        'lesson': lesson_n,
        'urok_title': _urok_title(section),
        'problems': _per_problem_chunks(section),
    }


def list_lessons(pdf_path):
    txt = _pdf_text(pdf_path)
    heads = [(int(m.group(1)), m.start())
             for m in re.finditer(r'Урок\s+(\d+)', txt)]
    seen = set()
    rows = []
    for n, s in heads:
        if n in seen:
            continue
        seen.add(n)
        # Grab title chars after marker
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
    args = ap.parse_args()
    if args.list_lessons:
        for n, t in list_lessons(args.pdf):
            print(f'Урок {n}: {t}')
        sys.exit(0)
    if args.lesson is None:
        sys.exit('--lesson is required (or use --list-lessons)')
    data = extract(args.pdf, args.lesson)
    json.dump(data, sys.stdout, ensure_ascii=False, indent=2)
    print()
