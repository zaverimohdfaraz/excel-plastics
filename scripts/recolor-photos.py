"""Derive photographic product images from the real Figma product photos.

- hdpe-reprocessed-grey: black PP photo, pellets re-toned to mottled grey/off-white
- pp-reprocessed-natural: blue photo, pellets re-toned to dull ivory/beige
- plastic-reprocess-material: 2x2 close-up mosaic of real colour photos
Background (cream) is preserved via a pellet mask.

Run: python3 scripts/recolor-photos.py
"""
import os

import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "scripts", "source")
OUT = os.path.join(ROOT, "public", "images", "products")


def load(name):
    return np.asarray(Image.open(os.path.join(SRC, name + ".png")).convert("RGB")).astype(np.float32)


def save(arr, name):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).save(
        os.path.join(OUT, name + ".webp"), "WEBP", quality=88, method=6)
    print("wrote", name)


def soft(mask, r=1.5):
    m = Image.fromarray((np.clip(mask, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    return np.asarray(m).astype(np.float32)[..., None] / 255.0


def blotch_noise(h, w, seed, scale=18):
    """Pellet-sized low-frequency variation so each granule gets its own tone."""
    rng = np.random.default_rng(seed)
    small = rng.random((h // scale + 2, w // scale + 2)).astype(np.float32)
    img = Image.fromarray((small * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(img).astype(np.float32) / 255.0


def grey_from_green():
    src = load("pp-green")
    r, g, b = src[..., 0], src[..., 1], src[..., 2]
    sat = g - (r + b) / 2
    mask = soft(np.clip((sat - 20) / 40, 0, 1))
    lum = 0.3 * r + 0.6 * g + 0.1 * b
    h, w = lum.shape
    n = blotch_noise(h, w, 4)
    shade = lum / max(float(np.percentile(lum[mask[..., 0] > 0.5], 95)), 1)
    shade = np.clip(shade, 0, 1.3)
    # Mottled reprocessed HDPE: each pellet a slightly different grey.
    grey = (150 + 70 * n)[..., None] * np.array([1.0, 1.0, 0.985])[None, None, :]
    tint = grey * (0.40 + 0.66 * shade[..., None])
    out = src * (1 - mask) + tint * mask
    save(out, "hdpe-reprocessed-grey")


def natural_from_blue():
    src = load("hdpe-blue")
    r, g, b = src[..., 0], src[..., 1], src[..., 2]
    sat = b - (r + g) / 2
    mask = soft(np.clip((sat - 25) / 40, 0, 1))
    lum = 0.2 * r + 0.3 * g + 0.5 * b  # shading of the pellet bodies
    h, w = lum.shape
    n = blotch_noise(h, w, 9)
    shade = lum / max(float(np.percentile(lum[mask[..., 0] > 0.5], 95)), 1)
    shade = np.clip(shade, 0, 1.25)
    ivory = np.array([236, 214, 170], dtype=np.float32)
    tint = ivory[None, None, :] * (0.42 + 0.62 * shade[..., None]) * (0.94 + 0.10 * n[..., None])
    out = src * (1 - mask) + tint * mask
    save(out, "pp-reprocessed-natural")


def mosaic():
    names = ["hdpe-blue", "pp-red", "pp-milky-white", "pp-green"]
    tiles = []
    for nm in names:
        im = Image.open(os.path.join(SRC, nm + ".png")).convert("RGB")
        tiles.append(im.crop((300, 380, 724, 804)).resize((512, 512), Image.LANCZOS))
    out = Image.new("RGB", (1024, 1024), (246, 240, 227))
    for i, t in enumerate(tiles):
        out.paste(t, ((i % 2) * 512, (i // 2) * 512))
    out.save(os.path.join(OUT, "plastic-reprocess-material.webp"), "WEBP", quality=88, method=6)
    print("wrote plastic-reprocess-material")


if __name__ == "__main__":
    grey_from_green()
    natural_from_blue()
    mosaic()
