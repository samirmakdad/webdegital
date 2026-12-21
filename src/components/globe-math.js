// Projection orthographique d'un globe filaire, dans la pose du logo :
// pôle incliné vers le spectateur et penché à droite.
export const LOGO_POSE = { lon: 12, tilt: 51, roll: 21 };

const rad = (d) => (d * Math.PI) / 180;

/** lat/lon (degrés) -> [x, y, z] sur une sphère de rayon 1 ; z > 0 = face visible. */
export function project(lat, lon, pose) {
  const la = rad(lat), lo = rad(lon + pose.lon), t = rad(pose.tilt), r = rad(pose.roll);
  const x = Math.cos(la) * Math.sin(lo);
  const y = Math.sin(la);
  const z = Math.cos(la) * Math.cos(lo);
  const y1 = y * Math.cos(t) - z * Math.sin(t);
  const z1 = y * Math.sin(t) + z * Math.cos(t);
  return [x * Math.cos(r) + y1 * Math.sin(r), x * Math.sin(r) - y1 * Math.cos(r), z1];
}

const range = (a, b, s) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);

export const PARALLELS = [60, 30, 0, -30].map((lat) => range(0, 360, 5).map((lon) => [lat, lon]));
export const MERIDIANS = range(0, 330, 30).map((lon) => range(-90, 90, 5).map((lat) => [lat, lon]));

/** Découpe une ligne en segments visibles et renvoie un attribut `d` SVG. */
export function visiblePath(lines, pose, radius, center) {
  let d = "";
  for (const line of lines) {
    let pen = false;
    for (const [lat, lon] of line) {
      const [x, y, z] = project(lat, lon, pose);
      if (z < 0) { pen = false; continue; }
      d += `${pen ? "L" : "M"}${(center + x * radius).toFixed(1)} ${(center + y * radius).toFixed(1)}`;
      pen = true;
    }
  }
  return d;
}
