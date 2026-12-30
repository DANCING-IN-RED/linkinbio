# python export.py <folder with open.png dark.png lit.png>   (needs pillow, numpy)
import os, sys
import numpy as np
from PIL import Image

src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../src/images")
rng = np.random.default_rng(4)

def load(name, lift):
    a = np.asarray(Image.open(f"{src}/{name}.png").convert("RGB")) / 255.0
    return np.clip(a**0.86 * 1.12, 0, 1) * 255 if lift else a * 255

def save(a, name, q):
    Image.fromarray(np.clip(a, 0, 255).astype("u1")).save(f"{out}/{name}.webp", quality=q, method=6)

wall = load("open", True)
k = 3.2 * (0.35 + np.clip(wall.mean(-1, keepdims=True) / 60, 0, 1))  # film grain, less in the dark
save(wall + rng.normal(0, 1, wall.shape[:2] + (1,)) * k * [1, 0.45, 0.45], "wall", 82)

w = wall.shape[0]
a, b = round(w / 2 - w * 0.1925 / 2), round(w / 2 + w * 0.1925 / 2)  # the clear opening
save(load("dark", True)[a:b, a:b], "screen-dark", 90)
save(load("lit", False)[a:b, a:b], "screen-lit", 90)
