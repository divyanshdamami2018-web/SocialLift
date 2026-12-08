"""
Builds the web-ready image set in src/assets/img and public/ from design-source/.

  python scripts/process-assets.py

- Logo (9.webp): decorative dots/blobs from the mockup background are dropped,
  the off-white background is converted to real transparency (colour-to-alpha),
  and the mark / wordmark / full lockup are exported separately.
- Memes: kept as-is (no re-design), only resized + converted to WebP.
  5.jpg (dollar bill) gets its plain white backdrop removed so it can float as a cut-out sticker.
"""
from pathlib import Path
from collections import deque

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design-source"
OUT = ROOT / "src" / "assets" / "img"
PUB = ROOT / "public"
OUT.mkdir(parents=True, exist_ok=True)
PUB.mkdir(parents=True, exist_ok=True)


def color_to_alpha(rgb: np.ndarray, bg: float = 253.0) -> np.ndarray:
    """GIMP-style colour-to-alpha against a near-white background."""
    rgb = rgb.astype(np.float64)
    a = np.clip((bg - rgb) / bg, 0, 1).max(axis=2)
    a_safe = np.where(a == 0, 1, a)[..., None]
    col = (rgb - bg * (1 - a[..., None])) / a_safe
    col = np.clip(col, 0, 255)
    return np.dstack([col, a * 255]).astype(np.uint8)


def save_webp(img: Image.Image, name: str, width: int, q: int = 82):
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    img.save(OUT / name, "WEBP", quality=q, method=6)
    print(f"  {name:28s} {img.size}")


# ---------------- Logo ----------------
print("logo")
logo = np.array(Image.open(SRC / "9.webp").convert("RGB")).copy()
logo[:330, :245] = 253          # dot grid (mockup decoration)
logo[:, :8] = 253               # left frame line from the screenshot
logo[:8, :] = 253               # top frame line
logo[:270, 1035:] = 253         # peach blob, top-right corner
rgba = Image.fromarray(color_to_alpha(logo))

full = rgba.crop((132, 160, 1140, 1052))
mark = rgba.crop((262, 160, 1010, 822))
word = rgba.crop((140, 856, 1132, 966))
tagline = rgba.crop((140, 1006, 1132, 1046))

for img, name, w in ((full, "logo-full", 640), (mark, "logo-mark", 240), (word, "logo-word", 560), (tagline, "logo-tagline", 560)):
    img.resize((w, round(w * img.height / img.width)), Image.LANCZOS).save(OUT / f"{name}.webp", "WEBP", quality=90, method=6)
print("  logo-full/mark/word/tagline webp")

# favicons
sq = Image.new("RGBA", (mark.width + 80, mark.width + 80), (0, 0, 0, 0))
sq.paste(mark, (40, 40 + (mark.width - mark.height) // 2), mark)
sq.resize((64, 64), Image.LANCZOS).save(PUB / "favicon.png")
apple = Image.new("RGBA", sq.size, (251, 246, 234, 255))
apple.alpha_composite(sq)
apple.convert("RGB").resize((180, 180), Image.LANCZOS).save(PUB / "apple-touch-icon.png")

# Open Graph image: cream canvas + real logo
og = Image.new("RGBA", (1200, 630), (251, 246, 234, 255))
lf = full.resize((round(full.width * 520 / full.height), 520), Image.LANCZOS)
og.alpha_composite(lf, ((1200 - lf.width) // 2, 55))
og.convert("RGB").save(PUB / "og-image.jpg", quality=88)
print("  favicon.png, apple-touch-icon.png, og-image.jpg")

# ---------------- Memes ----------------
print("memes")
memes = {
    "2.webp": ("meme-sarkar.webp", 900),
    "3.jpg": ("meme-bhago.webp", 736),
    "4.jpg": ("meme-success-ayega.webp", 736),
    "6.jpg": ("meme-bhagwan.webp", 736),
    "7.jpg": ("meme-mast-plan.webp", 735),
    "8.jpg": ("meme-future-baba.webp", 736),
}
for src, (dst, w) in memes.items():
    save_webp(Image.open(SRC / src).convert("RGB"), dst, w)

# Dollar bill: flood-fill the white backdrop from the image edges -> transparent cut-out
bill = np.array(Image.open(SRC / "5.jpg").convert("RGB")).astype(int)
h, w, _ = bill.shape
white = (bill.min(axis=2) > 238)
bgmask = np.zeros((h, w), bool)
q = deque()
for x in range(w):
    if white[0, x]:
        q.append((0, x))
for y in range(h):
    for x in (0, w - 1):
        if white[y, x]:
            q.append((y, x))
while q:
    y, x = q.popleft()
    if bgmask[y, x] or not white[y, x]:
        continue
    bgmask[y, x] = True
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and not bgmask[ny, nx] and white[ny, nx]:
            q.append((ny, nx))
alpha = Image.fromarray(np.where(bgmask, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
cut = Image.open(SRC / "5.jpg").convert("RGBA")
cut.putalpha(alpha)
cut = cut.crop((0, 505, w, h))
save_webp(cut, "meme-dollar-cutout.webp", 620, q=85)

# Style reference is NOT shipped with the site (it is someone else's design).
print("done")
