import { useEffect, useRef } from "react";
import { LOGO_POSE, MERIDIANS, PARALLELS, project } from "./globe-math.js";

const LINES = [...PARALLELS, ...MERIDIANS];
// Version allégée pour les petites tailles (avatar, bouton)
const SIMPLE_LINES = [PARALLELS[0], PARALLELS[2], ...MERIDIANS.filter((_, i) => i % 2 === 0)];
const shortest = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

/**
 * Globe filaire du logo.
 * - libre : tourne lentement et se fait glisser (spin, draggable)
 * - guidé : `focus` = longitude à amener face au spectateur
 * `points` : [{ lat, lon, label?, side? }], `active` = index mis en avant
 * `arc` : [i, j] relie deux points par un arc animé
 */
export default function Globe({
  className = "", label, pose = LOGO_POSE, spin = 0, draggable = false, simple = false,
  points = [], active = -1, focus = null, line = "#86A5F6", ink = "#12203F", paper = "#ffffff", arc = null,
}) {
  const ref = useRef(null);
  const props = useRef({});
  const wake = useRef(() => {});
  props.current = { spin, points, active, focus, line, ink, paper, arc, basePose: pose };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cur = { ...props.current.basePose };
    if (props.current.focus !== null) cur.lon = -props.current.focus;
    let size = 0, frame = 0, last = 0, visible = true, velocity = 0, drag = null;
    let drawn = still ? 1 : 0; // 0 -> 1 : le globe se trace à l'arrivée

    const paint = () => {
      const p = props.current;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.min(8, Math.max(1.8, size * 0.0085));
      const R = size / 2 - Math.max(w * 1.2, Math.min(14, size * 0.03));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      if (R <= 0) return;
      ctx.translate(size / 2, size / 2);
      ctx.lineWidth = w;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.strokeStyle = p.line;
      const ease = 1 - (1 - drawn) ** 3;

      ctx.beginPath();
      ctx.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease);
      ctx.stroke();

      ctx.beginPath();
      for (const l of simple ? SIMPLE_LINES : LINES) {
        let pen = false;
        const n = Math.ceil(l.length * ease);
        for (let i = 0; i < n; i++) {
          const [x, y, z] = project(l[i][0], l[i][1], cur);
          if (z < 0) { pen = false; continue; }
          if (pen) ctx.lineTo(x * R, y * R);
          else ctx.moveTo(x * R, y * R);
          pen = true;
        }
      }
      ctx.stroke();

      // Arc entre deux points (arc = [i, j]) et un point bleu qui fait l'aller-retour
      if (p.arc && p.points.length > 1) {
        const [a, b] = p.arc.map((i) => project(p.points[i].lat, p.points[i].lon, cur));
        const ang = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
        const at = (u) => {
          const k1 = Math.sin((1 - u) * ang) / Math.sin(ang), k2 = Math.sin(u * ang) / Math.sin(ang);
          const h = 1 + 0.06 * Math.sin(Math.PI * u);
          return [0, 1, 2].map((d) => (a[d] * k1 + b[d] * k2) * h);
        };
        const seen = ([x, y, z]) => z >= 0 || x * x + y * y > 1;
        ctx.save();
        ctx.globalAlpha = ease;
        ctx.strokeStyle = p.ink;
        ctx.lineWidth = w * 0.7;
        ctx.setLineDash([w * 1.6, w * 1.8]);
        ctx.beginPath();
        let pen = false;
        for (let i = 0; i <= 60; i++) {
          const q = at(i / 60);
          if (!seen(q)) { pen = false; continue; }
          if (pen) ctx.lineTo(q[0] * R, q[1] * R);
          else ctx.moveTo(q[0] * R, q[1] * R);
          pen = true;
        }
        ctx.stroke();
        const u = still ? 0.5 : (performance.now() / 2600) % 2;
        const q = at(u < 1 ? u : 2 - u);
        if (seen(q)) {
          ctx.fillStyle = "#3F6FF0";
          ctx.beginPath();
          ctx.arc(q[0] * R, q[1] * R, Math.max(4, size * 0.014), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      p.points.forEach((pt, i) => {
        const [x, y, z] = project(pt.lat, pt.lon, cur);
        const alpha = Math.min(1, Math.max(0, z * 5)) * ease;
        if (!alpha) return;
        const px = x * R, py = y * R, r = size * (i === p.active ? 0.03 : 0.017);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.ink;
        ctx.strokeStyle = p.paper;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (pt.label) {
          const fs = Math.max(13, size * 0.027);
          ctx.font = `600 ${fs}px "Hanken Grotesk Variable", "Alexandria Variable", sans-serif`;
          const h = fs * 2, bw = ctx.measureText(pt.label).width + fs * 1.4;
          // side : "left" / "right" place l'étiquette à côté du point, sinon au-dessus
          const gap = r + 8;
          const x0 = pt.side === "right" ? px + gap : pt.side === "left" ? px - gap - bw : px - bw / 2;
          const bx = Math.max(-size / 2, Math.min(x0, size / 2 - bw)), by = pt.side ? py - h / 2 : py - r - h - 8 < -size / 2 ? py + r + 8 : py - r - h - 8; // trop haut : sous le point
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, h, h / 2);
          ctx.fill();
          ctx.fillStyle = p.paper;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(pt.label, bx + bw / 2, by + h / 2 + 1);
        }
        ctx.globalAlpha = 1;
      });
    };

    const tick = (now) => {
      const p = props.current;
      const elapsed = (now - (last || now)) / 1000;
      const dt = Math.min(0.05, elapsed);
      last = now;
      let moving = !!drag;
      if (drawn < 1) { drawn = Math.min(1, drawn + elapsed / 1.6); moving = true; }
      if (p.focus !== null) {
        const d = shortest(-p.focus - cur.lon);
        if (Math.abs(d) > 0.05) { cur.lon += still ? d : d * Math.min(1, dt * 5); moving = true; }
      } else if (!drag) {
        if (Math.abs(velocity) > 0.5) { cur.lon += velocity * dt; velocity *= 0.95; moving = true; }
        if (p.spin && !still) { cur.lon += p.spin * dt; moving = true; }
        const back = p.basePose.tilt - cur.tilt;
        if (Math.abs(back) > 0.05) { cur.tilt += back * Math.min(1, dt * 2); moving = true; }
      }
      paint();
      frame = moving && visible ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };
    const start = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };
    wake.current = start;

    const ro = new ResizeObserver(() => {
      size = canvas.clientWidth;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(size * dpr);
      paint();
      start();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(canvas);

    const down = (e) => {
      drag = { x: e.clientX, y: e.clientY, t: performance.now() };
      velocity = 0;
      canvas.setPointerCapture(e.pointerId);
      start();
    };
    const move = (e) => {
      if (!drag) return;
      const now = performance.now();
      const dx = ((e.clientX - drag.x) / size) * 180, dy = ((e.clientY - drag.y) / size) * 120;
      cur.lon += dx;
      cur.tilt = Math.max(5, Math.min(85, cur.tilt + dy));
      velocity = Math.max(-240, Math.min(240, dx / Math.max(0.008, (now - drag.t) / 1000)));
      drag = { x: e.clientX, y: e.clientY, t: now };
    };
    const up = () => {
      if (still || (drag && performance.now() - drag.t > 80)) velocity = 0;
      drag = null;
    };
    const events = draggable ? { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up } : {};
    for (const [k, fn] of Object.entries(events)) canvas.addEventListener(k, fn);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      for (const [k, fn] of Object.entries(events)) canvas.removeEventListener(k, fn);
    };
  }, [draggable, simple]);

  useEffect(() => wake.current(), [focus, active, points]);

  return (
    <canvas
      ref={ref}
      className={`globe ${draggable ? "globe--drag" : ""} ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    />
  );
}
