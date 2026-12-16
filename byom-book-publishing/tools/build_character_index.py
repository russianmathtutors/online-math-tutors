"""Scan the character libraries and build a pHash index.

Writes {phash_hex: name} to character_phash_index.json. Used by
landscape_to_yaml.py to filter decorative mascots out of problem figures.

Usage: python build_character_index.py
"""
import json
import sys
from pathlib import Path

import imagehash
from PIL import Image

_REPO = Path(__file__).parent.parent
LIBS = [
    _REPO / 'illustrations' / 'characters',
    _REPO / 'assets' / 'characters',
    # Also include geometry/objects illustrations if any happen to be decorative accents
    _REPO / 'illustrations' / 'objects',
    _REPO / 'illustrations' / 'geometry',
]

OUT = _REPO / 'assets' / 'character_phash_index.json'


def _phash(path):
    try:
        with Image.open(path) as im:
            # phash is reliable; use 16-bit for extra resolution
            return str(imagehash.phash(im, hash_size=16))
    except Exception as e:
        print(f'  SKIP {path.name}: {e}', file=sys.stderr)
        return None


def main():
    index = {}
    for lib in LIBS:
        if not lib.is_dir():
            continue
        pngs = sorted(lib.glob('*.png')) + sorted(lib.glob('*.jpg'))
        print(f'{lib.name}: {len(pngs)} images')
        for p in pngs:
            h = _phash(p)
            if h is None:
                continue
            # Multiple files can share the same hash; keep all names for debugging
            index.setdefault(h, []).append(f'{lib.name}/{p.name}')
    OUT.write_text(json.dumps(index, indent=2))
    print(f'\nWrote {len(index)} unique hashes to {OUT}')


if __name__ == '__main__':
    main()
