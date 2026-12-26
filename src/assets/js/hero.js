// Обложка: буквы проходят восемь счётов один раз при загрузке; по кнопке — со звуком метронома.
const root = document.querySelector("[data-count]"), cells = [...root.children];
const btn = document.querySelector("[data-beat]"), label = document.querySelector("[data-beat-label]");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = 0, step = 0, ctx = null;
const show = (i) => cells.forEach((c, n) => c.classList.toggle("is-on", n === i));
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
