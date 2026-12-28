/* Dessine favicon.svg en PNG et ICO : Google n'affiche pas les icônes SVG. Utilisé par prerender.mjs. */
import { readFile, writeFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";
import { chunk } from "./shrink-png.mjs";

const NAVY = [0x12, 0x20, 0x3f], BLUE = [0x86, 0xa5, 0xf6];
const cover = (distance, size) => Math.min(1, Math.max(0, 0.5 - (distance * size) / 64));

// Fond arrondi (coin), cercle de rayon 24 et lignes du globe, dans un carré de 64
function draw(size, lines, corner) {
  const rows = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const X = ((x + 0.5) * 64) / size, Y = ((y + 0.5) * 64) / size;
    const qx = Math.abs(X - 32) - 32 + corner, qy = Math.abs(Y - 32) - 32 + corner;
    const box = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - corner;
    let near = Math.abs(Math.hypot(X - 32, Y - 32) - 24);
    for (const [a, b, c, d] of lines) {
      const t = Math.min(1, Math.max(0, ((X - a) * (c - a) + (Y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1)));
      near = Math.min(near, Math.hypot(X - a - t * (c - a), Y - b - t * (d - b)));
    }
    const ink = cover(near - 1.3, size);
    const at = y * (size * 4 + 1) + 1 + x * 4;
    for (let k = 0; k < 3; k++) rows[at + k] = Math.round(NAVY[k] + (BLUE[k] - NAVY[k]) * ink);
    rows[at + 3] = corner ? Math.round(255 * cover(box, size)) : 255;
  }
  const head = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, 8, 6, 0, 0, 0]);
  head.writeUInt32BE(size);
  head.writeUInt32BE(size, 4);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([signature, chunk("IHDR", head), chunk("IDAT", deflateSync(rows, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

export async function writeIcons(dir) {
  const svg = await readFile(`${dir}/favicon.svg`, "utf8");
  const lines = svg.match(/ d="([^"]+)"/)[1].split("M").filter(Boolean).flatMap((path) => {
    const points = path.split("L").map((p) => p.trim().split(" ").map(Number));
    return points.slice(1).map((p, i) => [...points[i], ...p]);
  });
  await writeFile(`${dir}/favicon-192.png`, draw(192, lines, 14));
  await writeFile(`${dir}/apple-touch-icon.png`, draw(180, lines, 0));
  const png = draw(48, lines, 14);
  const ico = Buffer.from([0, 0, 1, 0, 1, 0, 48, 48, 0, 0, 1, 0, 32, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
  ico.writeUInt32LE(png.length, 14);
  await writeFile(`${dir}/favicon.ico`, Buffer.concat([ico, png]));
}

export const svgLink = `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />`;
export const iconLinks = `<link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192" />
    ${svgLink}
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />`;
