"""Remove entries from the character pHash index so they stop being treated
as decorative (i.e., they become eligible as problem figures again).

Use when the auto-grown index wrongly flagged a real math figure as
decorative because it happened to pass the shape-heuristic threshold, OR
when you intentionally want to re-include a character.

Three ways to specify what to remove:

  1. By name substring (matches any index entry whose name/tag contains it):
     python unfilter_character.py --name "apple"
     python unfilter_character.py --name "hare"
     python unfilter_character.py --name "G4_Lesson 1"      # removes all auto/* entries from that pptx

  2. By image file path (computes its pHash, removes entries within distance):
     python unfilter_character.py --image /path/to/problem_figure.png

  3. By pHash hex directly:
     python unfilter_character.py --hash 9218a3e6b2341f7c

Dry-run by default; pass --apply to actually write the index.
"""
import argparse
import io
import json
import sys
from pathlib import Path

INDEX_PATH = Path(__file__).parent.parent / 'assets' / 'character_phash_index.json'


def _load():
    if not INDEX_PATH.exists():
        print(f'ERROR: index not found at {INDEX_PATH}', file=sys.stderr)
        sys.exit(2)
    return json.loads(INDEX_PATH.read_text())


def _save(index):
    INDEX_PATH.write_text(json.dumps(index, indent=2))


def _phash_of_image(path, hash_size=16):
    import imagehash
    from PIL import Image
    with Image.open(path) as im:
        return imagehash.phash(im, hash_size=hash_size)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--name', help='Substring match against entry names/tags')
    ap.add_argument('--image', help='Image file; match by pHash within distance')
    ap.add_argument('--hash', help='Exact or near pHash hex (within distance)')
    ap.add_argument('--distance', type=int, default=10,
                    help='Hamming distance threshold for --image/--hash '
                         '(default: 10, same as landscape_to_yaml.py)')
    ap.add_argument('--apply', action='store_true',
                    help='Actually write the index (default is dry-run)')
    args = ap.parse_args()

    if not (args.name or args.image or args.hash):
        ap.error('specify at least one of --name / --image / --hash')

    index = _load()
    print(f'Index has {len(index)} entries before')

    to_remove = set()

    if args.name:
        needle = args.name.lower()
        for h, names in index.items():
            if any(needle in n.lower() for n in names):
                to_remove.add(h)

    target_hash = None
    if args.image:
        target_hash = _phash_of_image(args.image)
    elif args.hash:
        import imagehash
        target_hash = imagehash.hex_to_hash(args.hash)

    if target_hash is not None:
        import imagehash
        for h in index:
            try:
                d = imagehash.hex_to_hash(h) - target_hash
                if d <= args.distance:
                    to_remove.add(h)
            except Exception:
                continue

    print(f'\nWould remove {len(to_remove)} entries:')
    for h in sorted(to_remove)[:30]:
        print(f'  {h[:12]}... → {index[h][:3]}')
    if len(to_remove) > 30:
        print(f'  ... and {len(to_remove) - 30} more')

    if not args.apply:
        print('\n(dry run — pass --apply to actually remove)')
        return

    for h in to_remove:
        index.pop(h, None)
    _save(index)
    print(f'\nRemoved {len(to_remove)} entries. Index now has {len(index)} entries.')


if __name__ == '__main__':
    main()
