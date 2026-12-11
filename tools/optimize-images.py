"""Turn the source photos in src/images into web-ready WebP files in assets/img.

Each photo gets a 1600px-wide and an 800px-wide version, plus an entry in
src/images.json (width/height) that the site build uses for srcset and to
reserve space on the page. Run again whenever a photo is added or replaced:

    python tools/optimize-images.py
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "src" / "images", ROOT / "assets" / "img"

manifest = {}
for path in sorted(SRC.glob("*.jpg")):
    image = Image.open(path).convert("RGB")
    entry = {}
    for suffix, max_width in (("", 1600), ("-800", 800)):
        width = min(image.width, max_width)
        height = round(image.height * width / image.width)
        image.resize((width, height), Image.LANCZOS).save(
            OUT / f"{path.stem}{suffix}.webp", "WEBP", quality=78, method=6
        )
        entry["w" + suffix.replace("-", "")] = width
        entry["h" + suffix.replace("-", "")] = height
    manifest[path.stem] = entry

# Social sharing image (JPEG, 1200x630), cropped from the centre of one photo.
share = Image.open(SRC / "team-laptops.jpg").convert("RGB")
scale = max(1200 / share.width, 630 / share.height)
share = share.resize((round(share.width * scale), round(share.height * scale)), Image.LANCZOS)
left, top = (share.width - 1200) // 2, (share.height - 630) // 2
share.crop((left, top, left + 1200, top + 630)).save(OUT / "share.jpg", "JPEG", quality=82)

(ROOT / "src" / "images.json").write_text(json.dumps(manifest, indent=2) + "\n")
print(f"{len(manifest)} photos optimised")
