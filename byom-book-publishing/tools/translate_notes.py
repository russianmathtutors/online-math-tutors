"""Translate Russian speaker notes in a delivered pptx to English via
`claude -p`. Only the `— Peterson methodology (ru) —` block is translated;
the English portions (original Peterson notes, our own labels) are left
intact.

Usage:
    python3 tools/translate_notes.py <pptx-path> [<more-paths>...]

Each file is re-saved in place with the Russian block replaced by an
English translation under a `— Peterson methodology (en) —` header.
"""
import re
import subprocess
import sys
from pathlib import Path

from pptx import Presentation

RU_HEADER = '— Peterson methodology (ru) —'
EN_HEADER = '— Peterson methodology (en) —'


def _translate(ru_text: str) -> str:
    """Translate one block of Russian text to English via `claude -p`.
    Preserves problem markers like `#5:` / `№ 5:`."""
    if not ru_text.strip():
        return ''
    prompt = (
        "Translate the following Russian mathematical/pedagogical text to "
        "English. Preserve any `#N:` or `№ N:` problem-number markers. "
        "Keep math expressions and numeric answers verbatim. Output ONLY "
        "the English translation, nothing else:\n\n" + ru_text
    )
    r = subprocess.run(
        ['claude', '-p', '--output-format', 'text', '--effort', 'low', prompt],
        capture_output=True, text=True, timeout=300,
    )
    if r.returncode != 0:
        raise RuntimeError(f'claude -p failed: {r.stderr[:300]}')
    return r.stdout.strip()


def _translate_notes_text(notes: str) -> str:
    """Translate EVERY Russian Peterson methodology block in `notes`. A slide
    may carry multiple blocks when the compactor packed several source
    slides into one output page."""
    out = ''
    rest = notes
    while True:
        i = rest.find(RU_HEADER)
        if i < 0:
            out += rest
            break
        out += rest[:i] + EN_HEADER
        body_start = i + len(RU_HEADER)
        body_rest = rest[body_start:]
        tail_m = re.search(r'\n—\s', body_rest)
        if tail_m:
            ru_body = body_rest[:tail_m.start()].strip()
            out += '\n' + _translate(ru_body)
            rest = body_rest[tail_m.start():]
        else:
            out += '\n' + _translate(body_rest.strip())
            rest = ''
    return out


def process_pptx(path: Path):
    pres = Presentation(str(path))
    n_translated = 0
    for i, slide in enumerate(pres.slides):
        if not slide.has_notes_slide:
            continue
        tf = slide.notes_slide.notes_text_frame
        if tf is None:
            continue
        notes = tf.text
        if RU_HEADER not in notes:
            continue
        print(f'  slide {i+1}: translating ({len(notes)} chars)...',
              file=sys.stderr)
        new_notes = _translate_notes_text(notes)
        # Replace by rewriting the text frame.
        tf.clear()
        tf.text = new_notes
        n_translated += 1
    pres.save(str(path))
    print(f'  {path.name}: {n_translated} slide(s) translated', file=sys.stderr)


if __name__ == '__main__':
    for p in sys.argv[1:]:
        process_pptx(Path(p))
