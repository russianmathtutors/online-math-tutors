"""Keep assets/character_phash_index.json in sync with the library folders.

This is the "live" version of build_character_index.py + unfilter_character.py:
it scans the on-disk library folders (illustrations/characters, assets/characters,
illustrations/objects, illustrations/geometry) and reconciles:

  - **New file on disk** that isn't in the index → ADD its pHash to the index
    so it starts getting filtered as decorative.
  - **Library entry in the index whose source file was deleted** → REMOVE that
    entry so it stops getting filtered. This is the auto-"unblacklist" flow:
    drop a file out of illustrations/objects/ and the next sync drops it
    from the filter.

Auto-grown entries (name prefix "auto/...") are left alone — they come from
Peterson pptx scans and their source file is a pptx blob, not a disk file.

Usage:
  python sync_character_index.py                 # one-shot sync (dry-run)
  python sync_character_index.py --apply         # one-shot sync, write changes
  python sync_character_index.py --watch 5       # poll every 5s, apply changes
"""
import argparse
import json
import sys
import time
from pathlib import Path

import imagehash
from PIL import Image

_REPO = Path(__file__).parent.parent
INDEX_PATH = _REPO / 'assets' / 'character_phash_index.json'

# (library-folder-name, repo-relative dir) — folder name is the tag prefix
# used in the index (e.g., "characters/", "objects/").
LIBS = [
    ('characters', _REPO / 'illustrations' / 'characters'),
    ('characters', _REPO / 'assets' / 'characters'),
    ('objects',    _REPO / 'illustrations' / 'objects'),
    ('geometry',   _REPO / 'illustrations' / 'geometry'),
]


def _phash_of(path, hash_size=16):
    try:
        with Image.open(path) as im:
            return str(imagehash.phash(im, hash_size=hash_size))
    except Exception as e:
        print(f'  skip {path.name}: {e}', file=sys.stderr)
        return None


def _scan_disk():
    """Return {phash: [tag, ...]} of what's currently on disk in the libraries."""
    on_disk = {}
    for tag_prefix, folder in LIBS:
        if not folder.is_dir():
            continue
        for p in sorted(list(folder.glob('*.png')) + list(folder.glob('*.jpg'))):
            h = _phash_of(p)
            if h is None:
                continue
            tag = f'{tag_prefix}/{p.name}'
            on_disk.setdefault(h, []).append(tag)
    return on_disk


def _sync_once(apply_changes):
    if not INDEX_PATH.exists():
        print(f'ERROR: index not found at {INDEX_PATH}', file=sys.stderr)
        sys.exit(2)
    index = json.loads(INDEX_PATH.read_text())
    on_disk = _scan_disk()

    disk_tags = {tag for tags in on_disk.values() for tag in tags}

    # ADDS: pHashes on disk but not in index → add
    adds = {h: tags for h, tags in on_disk.items() if h not in index}

    # REMOVES: index entries whose library tags all point to deleted files.
    # Only consider tags from library folders (no "auto/..." tags).
    removes = []
    cleans = {}  # hash → updated-name-list where we just drop stale library tags
    for h, tags in index.items():
        lib_tags = [t for t in tags if not t.startswith('auto/')]
        auto_tags = [t for t in tags if t.startswith('auto/')]
        if not lib_tags:
            continue  # pure-auto entry, leave alone
        still_on_disk = [t for t in lib_tags if t in disk_tags]
        if not still_on_disk and not auto_tags:
            removes.append(h)
        elif len(still_on_disk) < len(lib_tags):
            # Library tag file deleted but other tags remain (either auto/ or
            # another library file that shares the same pHash). Just prune
            # the stale tag.
            cleans[h] = still_on_disk + auto_tags

    print(f'Index has {len(index)} entries. On-disk library has {len(on_disk)} unique pHashes.')
    print(f'  ADDS     : {len(adds)}')
    print(f'  REMOVES  : {len(removes)}')
    print(f'  CLEAN    : {len(cleans)} entries have stale tags pruned')

    if not apply_changes:
        if adds:
            print('\n  Sample ADDS:')
            for h, tags in list(adds.items())[:5]:
                print(f'    {h[:12]}... → {tags[0]}')
        if removes:
            print('\n  Sample REMOVES:')
            for h in removes[:5]:
                print(f'    {h[:12]}... (was: {index[h]})')
        print('\n(dry run — use --apply or --watch to actually write)')
        return False  # no change

    for h, tags in adds.items():
        index[h] = tags
    for h in removes:
        index.pop(h, None)
    for h, new_tags in cleans.items():
        index[h] = new_tags

    INDEX_PATH.write_text(json.dumps(index, indent=2))
    print(f'  Wrote index with {len(index)} entries.')
    return bool(adds or removes or cleans)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--apply', action='store_true',
                    help='Write changes (default is dry run)')
    ap.add_argument('--watch', type=int, metavar='SECONDS',
                    help='Poll every N seconds, apply changes on every tick. '
                         'Runs until Ctrl-C.')
    args = ap.parse_args()

    if args.watch:
        print(f'Watching library folders, polling every {args.watch}s. Ctrl-C to stop.')
        while True:
            changed = _sync_once(apply_changes=True)
            if changed:
                print('--- sync tick ---')
            time.sleep(args.watch)
    else:
        _sync_once(apply_changes=args.apply)


if __name__ == '__main__':
    main()
