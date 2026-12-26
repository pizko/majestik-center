// Живые окна: видео грузится после первого кадра, играет только на экране и по желанию останавливается.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData, hover = matchMedia("(hover: hover)").matches;
let stopped = calm;
const ext = document.createElement("video").canPlayType("video/mp4; codecs=avc1.42E01E") ? "mp4" : "webm";
const play = (v) => { if (stopped) return; if (!v.src) { v.src = new URL(`../video/${v.dataset.src}.${ext}`, import.meta.url).href; v.addEventListener("playing", () => v.classList.add("is-live"), { once: true }); } v.play().catch(() => {}); };
const main = [...document.querySelectorAll(".wnd video, .kreml video")], small = [...document.querySelectorAll(".tile video")];
const onScreen = new Set();
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { onScreen.add(e.target); play(e.target); } else { onScreen.delete(e.target); e.target.pause(); } }), { rootMargin: "120px" });
const start = () => main.forEach((v) => io.observe(v));
document.readyState === "complete" ? start() : addEventListener("load", start);

// Карточки: на компьютере оживают под курсором, на телефоне — когда в середине экрана.
if (hover) small.forEach((v) => { const a = v.closest("a"), off = () => { v.pause(); v.classList.remove("is-live"); }; const on = () => { play(v); if (v.readyState > 2 && !stopped) v.classList.add("is-live"); }; a.addEventListener("pointerenter", on); a.addEventListener("focus", on); a.addEventListener("pointerleave", off); a.addEventListener("blur", off); });
else { const mid = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? play(e.target) : e.target.pause())), { rootMargin: "-32% 0px -32% 0px" }); small.forEach((v) => mid.observe(v)); }

const stop = document.querySelector("[data-stop]");
if (stop && !calm) { stop.hidden = false; stop.addEventListener("click", () => { stopped = !stopped; stop.setAttribute("aria-pressed", stopped); stop.setAttribute("aria-label", stopped ? "Включить видео" : "Остановить видео"); if (stopped) [...main, ...small].forEach((v) => v.pause()); else onScreen.forEach(play); }); }

// Окно ведёт к своим направлениям: ставим нужную вкладку.
const wins = [...document.querySelectorAll("[data-pick]")];
wins.forEach((w) => w.addEventListener("click", () => { const r = document.querySelector(`[data-picker] [value="${w.dataset.pick}"]`); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); } }));
// На телефоне окна по очереди становятся шире.
if (!hover && !calm && wins.length) { let i = 0; const next = () => { if (!stopped && onScreen.size) { wins.forEach((w, n) => w.classList.toggle("is-wide", n === i % 3)); i++; } }; next(); setInterval(next, 3200); }

// «Из зала на сцену»: прокрутка раскрывает кремлёвское видео на весь экран.
const stage = document.querySelector("[data-stage]");
if (stage && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  stage.classList.add("js-stage"); let busy = false;
  const move = () => { busy = false; const r = stage.getBoundingClientRect(), t = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))), p = Math.min(1, t / 0.55), q = Math.max(0, Math.min(1, (t - 0.5) / 0.25)); stage.style.setProperty("--p", (1 - (1 - p) ** 2).toFixed(4)); stage.style.setProperty("--q", q.toFixed(3)); };
  addEventListener("scroll", () => { if (!busy) { busy = true; requestAnimationFrame(move); } }, { passive: true }); addEventListener("resize", move); move();
  stage.querySelector(".kreml-text").addEventListener("focusin", () => { if (+stage.style.getPropertyValue("--q") < 1) scrollTo({ top: stage.offsetTop + (stage.offsetHeight - innerHeight) * 0.8 }); });
}
