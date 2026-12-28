/* Réduit la largeur d'un PNG 8 bits (RGB ou RGBA, non entrelacé), sans dépendance. Utilisé par prerender.mjs. */
import { readFile, writeFile } from "node:fs/promises";
import { crc32, deflateSync, inflateSync } from "node:zlib";

export const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};
const paeth = (a, b, c) => {
  const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
};
const predict = [() => 0, (a) => a, (a, b) => b, (a, b) => (a + b) >> 1, paeth];

export async function shrinkPng(file, maxWidth) {
  const png = await readFile(file);
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
  const n = { 2: 3, 6: 4 }[png[25]];
  if (w <= maxWidth || png[24] !== 8 || !n || png[28]) return;
  const parts = [];
  for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12)
    if (png.toString("latin1", at + 4, at + 8) === "IDAT") parts.push(png.subarray(at + 8, at + 8 + png.readUInt32BE(at)));
  const raw = inflateSync(Buffer.concat(parts));
  const row = w * n;
  const px = Buffer.alloc(row * h);
  for (let y = 0; y < h; y++) {
    const f = predict[raw[y * (row + 1)]];
    for (let x = 0; x < row; x++) {
      const i = y * row + x;
      px[i] = raw[y * (row + 1) + 1 + x] + f(x >= n ? px[i - n] : 0, y ? px[i - row] : 0, x >= n && y ? px[i - row - n] : 0);
    }
  }
  // Moyenne des pixels couverts, pondérée par la transparence
  const W = maxWidth, H = Math.round((h * W) / w), R = W * n;
  const small = Buffer.alloc(R * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const x0 = (x * w) / W, x1 = ((x + 1) * w) / W, y0 = (y * h) / H, y1 = ((y + 1) * h) / H;
    const sum = [0, 0, 0];
    let alpha = 0, area = 0;
    for (let v = Math.floor(y0); v < Math.min(h, Math.ceil(y1)); v++) for (let u = Math.floor(x0); u < Math.min(w, Math.ceil(x1)); u++) {
      const k = (Math.min(u + 1, x1) - Math.max(u, x0)) * (Math.min(v + 1, y1) - Math.max(v, y0));
      const i = v * row + u * n, a = n === 4 ? px[i + 3] * k : 255 * k;
      for (let c = 0; c < 3; c++) sum[c] += px[i + c] * a;
      alpha += a;
      area += k;
    }
    const o = y * R + x * n;
    for (let c = 0; c < 3; c++) small[o + c] = alpha ? Math.round(sum[c] / alpha) : 0;
    if (n === 4) small[o + 3] = Math.round(alpha / area);
  }
  const lines = [];
  for (let y = 0; y < H; y++) {
    let best, bestCost = Infinity;
    for (let f = 0; f < 5; f++) {
      const line = Buffer.alloc(R + 1);
      line[0] = f;
      let cost = 0;
      for (let x = 0; x < R; x++) {
        const i = y * R + x;
        const d = (small[i] - predict[f](x >= n ? small[i - n] : 0, y ? small[i - R] : 0, x >= n && y ? small[i - R - n] : 0)) & 255;
        line[x + 1] = d;
        cost += d < 128 ? d : 256 - d;
      }
      if (cost < bestCost) [best, bestCost] = [line, cost];
    }
    lines.push(best);
  }
  const head = Buffer.from(png.subarray(16, 29));
  head.writeUInt32BE(W);
  head.writeUInt32BE(H, 4);
  const out = Buffer.concat([png.subarray(0, 8), chunk("IHDR", head), chunk("IDAT", deflateSync(Buffer.concat(lines), { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
  if (out.length < png.length) await writeFile(file, out);
}
