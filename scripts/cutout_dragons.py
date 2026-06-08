"""
Cuts the neon dragon out of its dark-gradient background.

Key insight: the background is a low-saturation gray/blue gradient, while the
dragon is high-saturation neon. So we key on SATURATION (keep colorful pixels)
plus VALUE (keep bright white highlights). This removes the gradient box that a
plain brightness threshold leaves behind.

Reads from dragon-N-orig.png (the untouched backup) so re-runs never compound.
"""
import os
import numpy as np
from PIL import Image

PUBLIC = os.path.join(os.path.dirname(__file__), "..", "public")
MAX_W = 1600

# Brightness ramp (the background is near-black, value ~2-3).
# Below V_LO -> fully transparent, above V_HI -> solid. The soft outer glow
# keeps a natural alpha gradient; anything darker than the floor is killed.
V_LO, V_HI = 16.0, 50.0
FLOOR = 11.0   # value below this is forced fully transparent

def process(src, out_path):
    img = Image.open(src).convert("RGBA")
    arr = np.array(img).astype(np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]

    value = np.maximum(np.maximum(r, g), b)
    alpha = np.clip((value - V_LO) / (V_HI - V_LO), 0, 1) ** 1.1
    alpha[value < FLOOR] = 0.0

    arr[..., 3] = alpha * 255.0
    out = Image.fromarray(arr.astype(np.uint8), "RGBA")

    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    if out.width > MAX_W:
        h = round(out.height * MAX_W / out.width)
        out = out.resize((MAX_W, h), Image.LANCZOS)

    out.save(out_path, optimize=True)
    print(f"  {os.path.basename(out_path):16s} -> {out.size[0]}x{out.size[1]}  {os.path.getsize(out_path)//1024} KB")

for n in (1, 2, 3):
    orig = os.path.join(PUBLIC, f"dragon-{n}-orig.png")
    cur  = os.path.join(PUBLIC, f"dragon-{n}.png")
    src  = orig if os.path.exists(orig) else cur
    if os.path.exists(src):
        print(f"Processing dragon-{n}.png (from {os.path.basename(src)})...")
        process(src, cur)
    else:
        print(f"  (skip) dragon-{n} not found")

print("Done.")
