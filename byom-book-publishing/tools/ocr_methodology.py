"""OCR a scanned Peterson methodology/textbook PDF into a UTF-8 text file.

Uses pdftoppm → tesseract with --lang rus. For large PDFs, --pages lets you
limit the range (e.g. --pages 1-150) to save time.

Usage:
    python3 tools/ocr_methodology.py <input.pdf> <output.txt> [--pages A-B]
"""
import argparse
import subprocess
import sys
import tempfile
from pathlib import Path


def ocr_pdf(pdf_path: Path, out_txt: Path, pages: str | None = None, dpi: int = 300):
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        cmd = ['pdftoppm', '-r', str(dpi), '-png']
        if pages:
            a, b = [int(x) for x in pages.split('-')]
            cmd += ['-f', str(a), '-l', str(b)]
        cmd += [str(pdf_path), str(td / 'p')]
        print(f'Rasterizing {pdf_path.name} (pages={pages or "all"}, dpi={dpi})...',
              file=sys.stderr)
        subprocess.run(cmd, check=True)
        pngs = sorted(td.glob('p-*.png'))
        print(f'  {len(pngs)} PNG(s) produced, OCR-ing with tesseract -l rus',
              file=sys.stderr)
        chunks = []
        for i, png in enumerate(pngs, 1):
            r = subprocess.run(['tesseract', str(png), '-', '-l', 'rus',
                                '--psm', '3'],
                               capture_output=True, text=True)
            chunks.append(r.stdout)
            if i % 20 == 0 or i == len(pngs):
                print(f'  ocr {i}/{len(pngs)}', file=sys.stderr)
        out_txt.write_text('\n\f\n'.join(chunks))
        print(f'Wrote {out_txt} ({out_txt.stat().st_size} bytes)',
              file=sys.stderr)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf')
    ap.add_argument('out_txt')
    ap.add_argument('--pages', help='Page range, e.g. "1-150"')
    ap.add_argument('--dpi', type=int, default=300)
    args = ap.parse_args()
    ocr_pdf(Path(args.pdf), Path(args.out_txt), args.pages, args.dpi)
