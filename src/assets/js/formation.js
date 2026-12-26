// 75 точек — 75 танцоров. Построения: линии, круг, крылья.
const box = document.querySelector("[data-formation]"), cv = box.querySelector("canvas"), g = cv.getContext("2d");
const N = 75, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const shapes = {
  lines: (i) => [((i % 15) - 7) / 7.6, (Math.floor(i / 15) - 2) / 3.4],
  circle: (i) => { const r = [[1, 8, 0.2], [9, 16, 0.42], [25, 22, 0.66], [47, 28, 0.92]]; if (!i) return [0, 0]; const [a, n, k] = r.find(([a, n]) => i < a + n); const t = ((i - a) / n) * Math.PI * 2; return [Math.cos(t) * k * 0.82, Math.sin(t) * k * 0.82]; },
  // Крылья: по 34 точки на крыло (4 ряда перьев), 7 — фигура в центре
  wings: (i) => {
    if (i < 7) return i ? [0, -0.16 + i * 0.12] : [0, -0.34];
    const s = i % 2 ? 1 : -1, k = (i - 7) >> 1, rows = [11, 9, 8, 6]; let r = 0, c = k; while (c >= rows[r]) c -= rows[r++];
    const t = c / (rows[r] - 1), x = 0.09 + t * (1.12 - r * 0.21), y0 = -0.1 + r * 0.13, y1 = -0.62 + r * 0.25;
    return [s * x, y0 + (y1 - y0) * t * t - Math.sin(t * Math.PI) * (0.2 - r * 0.03)];
  },
};
let W, H, form = "wings", dots = Array.from({ length: N }, (_, i) => { const p = shapes.lines(i); return { x: p[0], y: p[1], vx: 0, vy: 0, d: Math.random() }; });
let raf = 0, seen = false, t0 = 0; const mouse = { x: 9, y: 9 };
function size() { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * k; cv.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); }
const geo = () => { const wide = W > 860, s = wide ? Math.min(W * 0.3, H * 0.46) : W * 0.41; return [wide ? W * 0.66 : W / 2, wide ? H * 0.5 : H * 0.54, s]; };
function frame(t) {
  const [cx, cy, s] = geo(); g.clearRect(0, 0, W, H); let move = 0;
  dots.forEach((p, i) => {
    let [tx, ty] = shapes[form](i);
    if (form === "wings" && i > 6 && !calm) ty += Math.sin(t / 900 - Math.abs(tx) * 2) * 0.05 * Math.abs(tx);
    const dx = p.x - mouse.x, dy = p.y - mouse.y, q = Math.hypot(dx, dy); if (q < 0.22) { tx += (dx / (q || 1)) * 0.12; ty += (dy / (q || 1)) * 0.12; }
    if (calm) { p.x = tx; p.y = ty; } else if (t - t0 > p.d * 420) { p.vx = (p.vx + (tx - p.x) * 0.035) * 0.84; p.vy = (p.vy + (ty - p.y) * 0.035) * 0.84; p.x += p.vx; p.y += p.vy; }
    move += Math.abs(p.vx);
    g.beginPath(); g.fillStyle = i === 0 ? "#faf7ef" : "#ff513a"; g.arc(cx + p.x * s, cy + p.y * s, Math.max(4, s * 0.021) * (i === 0 ? 1.5 : 1), 0, 7); g.fill();
  });
  if (seen && !calm) raf = requestAnimationFrame(frame);
}
const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
size(); addEventListener("resize", () => { size(); run(); });
new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) t0 = performance.now(); seen = e.isIntersecting; if (seen) run(); else cancelAnimationFrame(raf); }, { threshold: 0.2 }).observe(box);
box.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const r = cv.getBoundingClientRect(), [cx, cy, s] = geo(); mouse.x = (e.clientX - r.left - cx) / s; mouse.y = (e.clientY - r.top - cy) / s; });
box.addEventListener("pointerleave", () => { mouse.x = mouse.y = 9; });
box.querySelectorAll("[data-form]").forEach((b) => b.addEventListener("click", () => {
  form = b.dataset.form; t0 = performance.now(); dots.forEach((p) => (p.d = Math.random()));
  box.querySelectorAll("[data-form]").forEach((x) => x.setAttribute("aria-pressed", x === b)); run();
}));
