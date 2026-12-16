"""After the compactor runs, walk the final page_plan and assign problem
numbers 1, 2, 3, ... in reading order per level.

Without this step, problems retain whatever `renumber` the authoring pass
baked in. The look-ahead packer (`compact_pages.py`) reorders them freely,
so the student sees numbers out of order (1, 2, 5, 3, 4, 20, 13, ...).

Challenge-star status is preserved: a problem with `challenge_star: true`
is rendered as `N*`; non-star problems get plain `N`. Numbers run
independently per level (Regular starts at 1, Advanced starts at 1).

Idempotent. Safe to re-run — always rewrites from scratch.

Usage: python renumber_sequential.py lesson3.yaml [--apply]
"""
import argparse
import sys
from pathlib import Path

import yaml


def renumber_level(level_plan: list, problems_by_number: dict) -> dict:
    """Assign sequential numbers 1..N per SECTION (CW restarts at 1 after
    the homework_divider). Returns {cw: last_cw_n, hw: last_hw_n}."""
    n = 0
    seen_div = False
    counts = {"cw": 0, "hw": 0}
    for pg in level_plan:
        if pg.get("type") == "homework_divider":
            seen_div = True
            n = 0  # restart numbering for HW section
            continue
        for b in pg.get("blocks", []):
            if b.get("type") != "problem":
                continue
            n += 1
            b["renumber"] = n
            counts["hw" if seen_div else "cw"] = n
    return counts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("yaml")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()

    path = Path(args.yaml)
    with open(path) as f:
        d = yaml.safe_load(f)
    probs_by_num = {p["number"]: p for p in d.get("original_problems", [])}
    total = 0
    for level in ("regular", "advanced"):
        plan = d.get("page_plan", {}).get(level, [])
        c = renumber_level(plan, probs_by_num)
        hw_desc = f", HW 1..{c['hw']}" if c['hw'] else ""
        print(f"[renumber] {level}: CW 1..{c['cw']}{hw_desc}")
        total += c['cw'] + c['hw']
    if not args.apply:
        print("[renumber] dry-run — pass --apply to write")
        return
    with open(path, "w") as f:
        yaml.safe_dump(d, f, sort_keys=False, allow_unicode=True, width=120)
    print(f"[renumber] wrote {path}")


if __name__ == "__main__":
    main()
