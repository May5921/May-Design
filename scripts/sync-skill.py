"""Sync generated copies from canonical sources. No network/dependencies."""
from pathlib import Path
import argparse
import shutil
import sys
ROOT=Path(__file__).resolve().parent.parent
PAIRS=[["PRINCIPLES.md","skills/may-design/references/library/PRINCIPLES.md"],["COMPONENTS.md","skills/may-design/references/library/COMPONENTS.md"],["FOUNDATIONS.md","skills/may-design/references/library/FOUNDATIONS.md"],["INTERACTION.md","skills/may-design/references/library/INTERACTION.md"],["PATTERNS.md","skills/may-design/references/library/PATTERNS.md"],["REVIEW.md","skills/may-design/references/library/REVIEW.md"],["m3/libraries.md","skills/may-design/references/library/m3/libraries.md"],["m3/official.md","skills/may-design/references/library/m3/official.md"],["expressive/README.md","skills/may-design/references/library/expressive/README.md"],["references/README.md","skills/may-design/references/library/references/README.md"],["references/project-constraints.md","skills/may-design/references/library/references/project-constraints.md"],["references/interaction-research.md","skills/may-design/references/library/references/interaction-research.md"],["references/linear-interaction-patterns.md","skills/may-design/references/library/references/linear-interaction-patterns.md"],["references/interaction-decision-evidence.md","skills/may-design/references/library/references/interaction-decision-evidence.md"],["references/product-composition.md","skills/may-design/references/library/references/product-composition.md"],["archive/product-composition-2026-12-08.md","skills/may-design/references/library/archive/product-composition-2026-12-08.md"],["tests/README.md","skills/may-design/references/library/tests/README.md"],["tests/interaction-benchmark.md","skills/may-design/references/library/tests/interaction-benchmark.md"],["tests/disclosure-regression.md","skills/may-design/references/library/tests/disclosure-regression.md"],["tests/check-disclosure.py","skills/may-design/references/library/tests/check-disclosure.py"],["tests/material-web/entry.js","skills/may-design/assets/material-web/entry.js"],["tests/material-web/index.html","skills/may-design/assets/material-web/index.html"],["tests/material-web/package.json","skills/may-design/assets/material-web/package.json"],["tests/material-web/package-lock.json","skills/may-design/assets/material-web/package-lock.json"]]
PAIRS += [["references/product-atlas/catalog.json","skills/may-design/references/library/references/product-atlas/catalog.json"],["references/product-atlas/README.md","skills/may-design/references/library/references/product-atlas/README.md"],["references/product-atlas/google.md","skills/may-design/references/library/references/product-atlas/google.md"],["references/product-atlas/products.md","skills/may-design/references/library/references/product-atlas/products.md"],["references/product-atlas/training.md","skills/may-design/references/library/references/product-atlas/training.md"]]
PAIRS += [["tests/evals/README.md","skills/may-design/references/library/tests/evals/README.md"]]
PAIRS += [["tests/evals/round-001.md","skills/may-design/references/library/tests/evals/round-001.md"]]
PAIRS += [["tests/evals/round-001-audit.json","skills/may-design/references/library/tests/evals/round-001-audit.json"]]
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--check",action="store_true")
    args=parser.parse_args()
    drift=[]
    for src,dst in PAIRS:
        src,dst=ROOT/src,ROOT/dst
        if not src.is_file():
            print("Missing source:",src);return 1
        if dst.is_file() and src.read_bytes()==dst.read_bytes():continue
        if args.check:drift.append(str(dst.relative_to(ROOT)));continue
        dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,dst)
    if drift:
        print("Out of sync:\n"+"\n".join(drift));return 1
    print(f"{len(PAIRS)} generated files synchronized")
    return 0
if __name__=="__main__":sys.exit(main())
