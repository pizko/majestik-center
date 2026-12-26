// Вкладки «Все / Детям / Взрослым / Для пары» и раскладка по видимым направлениям.
const form = document.querySelector("[data-picker]"), list = document.querySelector("[data-catalog]"), rows = [...document.querySelectorAll(".tile")], out = document.querySelector("[data-result]");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Первые два видимых — крупно, остальные по три в ряд; хвост ряда растягивается, чтобы не было пустот.
function lay() {
  const v = rows.filter((r) => !r.hidden), tail = (v.length - 2) % 3;
  rows.forEach((r) => (r.className = "tile"));
  v.forEach((r, i) => r.classList.add(v.length === 1 ? "tile-one" : i < 2 ? "tile-big" : tail === 1 && i === v.length - 1 ? "tile-one" : tail === 2 && i >= v.length - 2 ? "tile-big" : "tile-small"));
}
function set() { const who = form.elements.who.value; rows.forEach((r) => (r.hidden = !!who && !r.dataset.who.split(" ").includes(who))); lay(); out.textContent = `Показано направлений: ${rows.filter((r) => !r.hidden).length}`; }
if (form) {
  form.addEventListener("change", () => {
    if (calm) return set();
    list.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, fill: "forwards" }).onfinish = (e) => { set(); e.target.cancel(); list.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); };
  });
  if (form.elements.who.value) set(); else lay();
}
// Фото направления плавно вырастает в обложку его страницы, если браузер умеет переходы между страницами.
list?.addEventListener("click", (e) => { const img = e.target.closest(".tile a")?.querySelector("img"); if (img) img.style.viewTransitionName = "dir-photo"; });
addEventListener("pageshow", () => rows.forEach((r) => (r.querySelector("img").style.viewTransitionName = "")));
