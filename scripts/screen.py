# python scripts/screen.py   (needs pillow, numpy)
# The supplied logo, seen through a perforated screen. Two colours: black and
# the logo's own red. The logo's outline is used exactly as it is.
import os
import numpy as np
from PIL import Image

RED = np.array([0x9B, 0x0B, 0x00])
HOLES = 34  # rows of holes down the logo
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

logo = Image.open(f"{root}/brand/logo-r-red.webp").getchannel("A")
n = logo.height
mask = np.zeros((n, n))
mask[:, : logo.width] = np.asarray(logo) / 255

row = n / HOLES
pitch = row / (3**0.5 / 2)
y, x = np.mgrid[:n, :n] + 0.5
near = np.full((n, n), 1e9)
r0 = np.floor(y / row)
for r in (r0, r0 + 1, r0 - 1):
    cx = x - (r % 2) * pitch / 2
    dx = cx - (np.floor(cx / pitch) + 0.5) * pitch
    near = np.minimum(near, np.hypot(dx, y - (r + 0.5) * row))
holes = np.clip(pitch * 0.465 - near + 0.5, 0, 1)

t = np.asarray(Image.fromarray((mask * holes * 255).astype("u1")).resize((1000, 1000), Image.LANCZOS)) / 255
t = np.round(t * 32) / 32
Image.fromarray((t[..., None] * RED).round().astype("u1")).save(f"{root}/src/images/screen.webp", lossless=True, method=6)
