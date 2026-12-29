"""Prepares pictures for the site.

    python3 tools/add-photos.py film ~/Desktop/scans/*.jpg
    python3 tools/add-photos.py life ~/Desktop/bike.jpg

Writes a large copy (2400 px) and a small one (900 px) into photos/, turned the right way up
and without metadata, so no GPS position is published. Prints an entry for js/photos.js for
each picture. Needs Pillow: python3 -m pip install Pillow
"""

import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

if len(sys.argv) < 3 or sys.argv[1] not in ("film", "life"):
    sys.exit(__doc__)

folder = Path(__file__).resolve().parent.parent / "photos" / sys.argv[1]
(folder / "small").mkdir(parents=True, exist_ok=True)

for source in map(Path, sys.argv[2:]):
    name = re.sub(r"[^\w]+", "-", source.stem.lower()).strip("-_") + ".jpg"
    if (folder / name).exists():
        print(f"// skipped {source.name}: photos/{sys.argv[1]}/{name} already exists")
        continue
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
    # A fresh image carries over the pixels and nothing else.
    clean = Image.new("RGB", image.size)
    clean.paste(image)
    clean.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
    width, height = clean.size
    clean.save(folder / name, quality=88, optimize=True, progressive=True)
    clean.thumbnail((900, 900), Image.Resampling.LANCZOS)
    clean.save(folder / "small" / name, quality=82, optimize=True, progressive=True)
    print(f"{{ file: '{name}', width: {width}, height: {height}, alt: '', title: '', place: '', date: '', camera: '', film: '' }},")
