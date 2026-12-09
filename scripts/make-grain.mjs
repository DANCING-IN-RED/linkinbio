/**
 * Generates src/assets/grain.png: a tileable paper-grain texture for the page
 * ground, matched to the grain measured on The First Confession cover
 * (ground ≈ rgb(128 11 13), per-channel spread ≈ 7 / 4.5 / 5).
 *
 *   node scripts/make-grain.mjs
 *
 * The cover itself is never touched; this only textures the page behind it.
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const SIZE = 256; // shown at 128 CSS px → one grain per device pixel on 2x screens
const BASE = [128, 11, 13];
const SPREAD = [7, 4.2, 4.8];

// Deterministic PRNG so the file is reproducible.
let seed = 0x9b0b00;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const gauss = () => Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());

// One luminance-like noise field shared by the channels (paper grain is not
// coloured noise), slightly softened so it reads as fibre, not pixels.
const field = new Float32Array(SIZE * SIZE).map(gauss);
const soft = new Float32Array(SIZE * SIZE);
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    let sum = 0, w = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const k = dx === 0 && dy === 0 ? 4 : dx === 0 || dy === 0 ? 1.2 : 0.6;
        sum += k * field[((y + dy + SIZE) % SIZE) * SIZE + ((x + dx + SIZE) % SIZE)];
        w += k;
      }
    }
    soft[y * SIZE + x] = sum / w;
  }
}
let sd = 0;
for (const v of soft) sd += v * v;
sd = Math.sqrt(sd / soft.length);

const px = Buffer.alloc(SIZE * SIZE * 3);
for (let i = 0; i < soft.length; i++) {
  const n = soft[i] / sd;
  for (let c = 0; c < 3; c++) {
    px[i * 3 + c] = Math.max(0, Math.min(255, Math.round(BASE[c] + n * SPREAD[c])));
  }
}

await sharp(px, { raw: { width: SIZE, height: SIZE, channels: 3 } })
  .png({ compressionLevel: 9, palette: true, colours: 48, dither: 0 })
  .toFile(fileURLToPath(new URL("../src/assets/grain.png", import.meta.url)));
console.log("wrote src/assets/grain.png");
