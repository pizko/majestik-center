// Обложка: буквы проходят восемь счётов один раз при загрузке; по кнопке — со звуком метронома.
const root = document.querySelector("[data-count]"), cells = [...root.children];
const btn = document.querySelector("[data-beat]"), label = document.querySelector("[data-beat-label]");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = 0, step = 0, ctx = null;
// Буквы тянутся трансформациями, без перестройки макета: активная шире, соседи по строке уже.
function show(i) {
  cells.forEach((c, n) => c.classList.toggle("is-on", n === i));
  const rows = cells.reduce((m, c) => m.set(c.offsetTop, [...(m.get(c.offsetTop) || []), c]), new Map());
  for (const row of rows.values()) {
    const w = row.map((c) => c.offsetWidth), sum = w.reduce((a, b) => a + b), k = row.indexOf(cells[i]);
    const big = k < 0 ? 0 : Math.min(sum * 0.42, w[k] + sum * 0.24), rest = k < 0 ? 1 : (sum - big) / (sum - w[k]);
    let shift = 0;
    row.forEach((c, n) => {
      const f = k < 0 ? 1 : n === k ? big / w[n] : rest;
      c.style.transform = `translateX(${shift.toFixed(1)}px)`; c.firstElementChild.style.transform = `scaleX(${f.toFixed(4)})`;
      shift += w[n] * (f - 1);
    });
  }
}
function click(accent) {
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(accent ? 220 : 150, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.12);
  g.gain.setValueAtTime(accent ? 0.5 : 0.28, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.2);
}
function stop() { clearInterval(timer); timer = 0; show(-1); btn.setAttribute("aria-pressed", "false"); label.textContent = "Включить счёт"; }
btn.addEventListener("click", () => {
  if (timer) return stop();
  clearInterval(intro);
  ctx ??= new AudioContext(); ctx.resume();
  step = 0; btn.setAttribute("aria-pressed", "true"); label.textContent = "Остановить";
  const tick = () => { const i = step % 8; show(i); click(i % 4 === 0); step++; };
  tick(); timer = setInterval(tick, 480);
});
document.addEventListener("visibilitychange", () => { if (document.hidden && timer) stop(); });
let intro = 0;
if (!calm) { let i = 0; intro = setInterval(() => { show(i < 8 ? i : -1); if (i++ >= 8) clearInterval(intro); }, 170); }

if (!calm && matchMedia("(hover: hover)").matches) {
  let over = -1;
  root.addEventListener("pointermove", (e) => {
    if (timer) return; const r = root.getBoundingClientRect(), x = e.clientX - r.left; clearInterval(intro);
    const i = cells.findIndex((c) => x >= c.offsetLeft - root.offsetLeft && x < c.offsetLeft - root.offsetLeft + c.offsetWidth + 12);
    if (i !== over) show((over = i));
  });
  root.addEventListener("pointerleave", () => { over = -1; if (!timer) show(-1); });
}
addEventListener("resize", () => show(cells.findIndex((c) => c.classList.contains("is-on"))));
