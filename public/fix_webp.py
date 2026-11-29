from pathlib import Path
from PIL import Image, ImageDraw

Image.MAX_IMAGE_PIXELS = None

img_path = Path(__file__).resolve().parent / "hands.webp"

img = Image.open(img_path)
img.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
img = img.convert("RGBA")
w, h = img.size

for pt in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
    if img.getpixel(pt)[3] > 0:
        ImageDraw.floodfill(img, pt, (0, 0, 0, 0), thresh=45)

bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)

img.save(img_path, "WEBP", quality=85, method=6)