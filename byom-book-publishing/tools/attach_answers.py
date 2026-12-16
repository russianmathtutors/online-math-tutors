"""Attach {problem_num: english_answer_text} from a JSON file onto a lesson YAML.

Matches by the TRAILING INTEGER in `number:` (e.g. `CW#5` → 5, `HW#3` → 3 if --hw).
Writes `answer_notes:` on the matched problem. Does nothing if there's no match.

Usage:
    python attach_answers.py <lesson.yaml> <answers.json> [--section classwork|homework]
"""
import argparse
import json
import re
import sys
from pathlib import Path

import yaml


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('yaml_path')
    ap.add_argument('answers_json')
    ap.add_argument('--section', default='classwork',
                    choices=['classwork', 'homework', 'any'],
                    help='which problems in the YAML to attempt to match')
    ap.add_argument('--offset', type=int, default=0,
                    help='Add to methodology problem numbers before matching '
                         'YAML numbers. Use when the landscape pptx numbers '
                         'problems continuously across the whole book while '
                         'the methodology restarts at 1 per Урок.')
    ap.add_argument('--append-label', default=None,
                    help='If set and a problem already has answer_notes, '
                         'append the new content under this label instead '
                         'of overwriting. Use to layer multiple sources '
                         '(methodology + Ответы).')
    args = ap.parse_args()

    yp = Path(args.yaml_path)
    ans = json.loads(Path(args.answers_json).read_text())['answers']

    data = yaml.safe_load(yp.read_text())
    probs = data.get('original_problems', [])

    # Build a per-parent-number aggregation of answer chunks, so sub-part
    # keys like "2(b)", "2(v)" all land on parent problem #2 as one combined
    # note. Keys that are already plain integers (e.g. "5") act as the parent.
    from collections import OrderedDict
    by_parent = OrderedDict()
    for k, v in ans.items():
        if not v:
            continue
        m = re.match(r'(\d+)', k)
        if not m:
            continue
        parent = str(int(m.group(1)) + args.offset)
        label_match = re.match(r'(\d+)([^0-9].*)?', k)
        label_suffix = (label_match.group(2) or '').strip()
        # For plain integer keys, emit text as-is. For sub-part keys emit a
        # labeled chunk so the teacher knows which sub-item each note is for.
        if label_suffix:
            chunk = f"{k}: {v}"
        else:
            chunk = v
        by_parent.setdefault(parent, []).append(chunk)

    matched = 0
    for p in probs:
        if args.section != 'any' and p.get('section') != args.section:
            continue
        num_str = str(p.get('number', ''))
        m = re.search(r'(\d+)\s*$', num_str)
        if not m:
            continue
        key = m.group(1)
        if key in by_parent:
            new_content = '\n\n'.join(by_parent[key])
            existing = p.get('answer_notes', '')
            if existing and args.append_label:
                p['answer_notes'] = f"{existing}\n\n— {args.append_label} —\n{new_content}"
            else:
                p['answer_notes'] = new_content
            matched += 1

    yp.write_text(yaml.safe_dump(data, sort_keys=False,
                                  allow_unicode=True, width=120))
    print(f'Attached {matched} answer_notes to {yp.name} (section={args.section})')


if __name__ == '__main__':
    main()
