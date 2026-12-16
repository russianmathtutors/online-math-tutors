"""Auto-expand the character pHash index by scanning all landscape pptx files
for PICTURE shapes that REPEAT across multiple lessons.

Logic: A real problem figure (a graph, a number line, a specific diagram)
appears in exactly ONE lesson. A decorative character/mascot appears in
MANY lessons because it's reused across the book. So any PICTURE whose
pHash is seen in ≥2 distinct lesson pptx files is almost certainly
decorative — add it to the character index.

This is a one-time build step; re-run when new lesson sources are added.

Usage: python auto_grow_character_index.py [--min-appearances N]
"""
import argparse
import io
import json
import sys
from collections import defaultdict
from pathlib import Path

import imagehash
from PIL import Image
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

_REPO = Path(__file__).parent.parent
ROOT = _REPO / 'Russian Math (BYOM)'
INDEX_PATH = _REPO / 'assets' / 'character_phash_index.json'


def _walk_pptx():
    """Yield (pptx_path) for every Peterson landscape lesson pptx."""
    for p in ROOT.rglob('*.pptx'):
        # Skip our own output files and anything under an old/ folder
        if any(part == 'old' for part in p.parts):
            continue
        if p.name.startswith('~$'):
            continue
        yield p


EMU = 914400

def _shape_phash(shape):
    try:
        if shape.shape_type != MSO_SHAPE_TYPE.PICTURE:
            return None
        blob = shape.image.blob
        with Image.open(io.BytesIO(blob)) as im:
            return str(imagehash.phash(im, hash_size=16))
    except Exception:
        return None


def _looks_decorative(shape):
    """Heuristic: a character/mascot-shaped shape is roughly square (aspect
    0.4–2.5), moderately sized (1"–5" per side). Real problem figures tend
    to be either very small (accent icons, filtered elsewhere), very wide
    (number lines, tables), or very tall (multi-column arithmetic layouts).
    Used to constrain the auto-grow index when we drop the min-appearances
    threshold to 1 — we only want to add shapes that LOOK like characters.
    """
    w = shape.width / EMU if shape.width else 0
    h = shape.height / EMU if shape.height else 0
    if w == 0 or h == 0:
        return False
    aspect = w / h
    if not (0.4 <= aspect <= 2.5):
        return False
    if not (1.0 <= w <= 5.0 and 1.0 <= h <= 5.5):
        return False
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--min-appearances', type=int, default=2,
                    help='min distinct lesson pptx files a pHash must appear '
                         'in to count as decorative (default: 2)')
    ap.add_argument('--require-decorative-shape', action='store_true',
                    help='When --min-appearances=1, only accept shapes that '
                         'LOOK decorative (character-like aspect & size). '
                         'Prevents real problem figures from being added.')
    args = ap.parse_args()

    if args.min_appearances <= 1 and not args.require_decorative_shape:
        print('WARN: min-appearances=1 without --require-decorative-shape '
              'will index every PICTURE as "decorative". Use the flag.',
              file=sys.stderr)

    # phash -> set of distinct lesson files it appeared in (filtered by shape
    # heuristic when --require-decorative-shape is set)
    seen = defaultdict(set)
    total_pptx = 0
    for p in _walk_pptx():
        total_pptx += 1
        try:
            pres = Presentation(str(p))
        except Exception as e:
            print(f'  skip {p.name}: {e}', file=sys.stderr)
            continue
        for slide in pres.slides:
            for shape in slide.shapes:
                if args.require_decorative_shape and not _looks_decorative(shape):
                    continue
                h = _shape_phash(shape)
                if h:
                    seen[h].add(str(p))
        if total_pptx % 20 == 0:
            print(f'  scanned {total_pptx} pptx...')
    print(f'\nScanned {total_pptx} pptx files, {len(seen)} unique pHashes')

    # Merge with existing index
    existing = {}
    if INDEX_PATH.exists():
        existing = json.loads(INDEX_PATH.read_text())
    merged = dict(existing)
    added = 0
    for h, files in seen.items():
        if len(files) >= args.min_appearances:
            if h not in merged:
                merged[h] = []
                added += 1
            # Add a trace of where it came from
            for f in sorted(files)[:3]:
                tag = f'auto/{Path(f).name}'
                if tag not in merged[h]:
                    merged[h].append(tag)
    INDEX_PATH.write_text(json.dumps(merged, indent=2))
    print(f'Added {added} new decorative pHashes (appeared in ≥{args.min_appearances} lessons)')
    print(f'Index now has {len(merged)} total entries → {INDEX_PATH}')


if __name__ == '__main__':
    main()
