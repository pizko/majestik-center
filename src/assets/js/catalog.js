// Каталог: рисунок танца следует за выбранной строкой; подбор фильтрует строки.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let raf = 0;
function draw(svg) {
  const fig = svg.closest(".floor"), path = svg.querySelector(".floor-path"), dot = svg.querySelector(".floor-dot");
  cancelAnimationFrame(raf); fig.classList.remove("is-drawing"); if (calm) return;
  void fig.offsetWidth; fig.classList.add("is-drawing");
  const len = path.getTotalLength(), anim = path.getAnimations()[0]; dot.style.opacity = 1;
  const go = () => {
    const p = anim?.effect.getComputedTiming().progress ?? 1, pt = path.getPointAtLength(len * p);
    dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
    if (p < 1 && anim.playState !== "finished") raf = requestAnimationFrame(go);
  };
  go();
}
const cat = document.querySelector("[data-catalog]");
if (cat) {
  const rows = [...cat.querySelectorAll(".cat-row")], name = cat.querySelector("[data-floor-name]"); let now = "";
  const pick = (row) => {
    if (!row || row.dataset.id === now) return; now = row.dataset.id;
    rows.forEach((r) => r.classList.toggle("is-on", r === row));
    cat.querySelectorAll("[data-floor]").forEach((s) => { s.toggleAttribute("hidden", s.dataset.floor !== now); if (s.dataset.floor === now) draw(s); });
    name.textContent = row.querySelector(".cat-name").textContent.toLowerCase().replace("офп", "ОФП").replace("zumba", "Zumba");
  };
  rows.forEach((r) => { r.addEventListener("pointerenter", () => pick(r)); r.addEventListener("focusin", () => pick(r)); });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (!now) pick(rows[0]); } }, { threshold: 0.15 }).observe(cat);
  const form = document.querySelector("[data-picker]"), out = document.querySelector("[data-result]");
  if (form) {
    const say = { child: "для ребёнка", adult: "для взрослого", couple: "для пары" };
    const apply = () => {
      const f = new FormData(form), who = f.get("who"), goal = who === "couple" ? "" : f.get("goal");
      const has = (r, k, v) => !v || r.dataset[k].split(" ").includes(v);
      const vis = rows.filter((r) => { const ok = has(r, "who", who) && has(r, "goals", goal); r.hidden = !ok; return ok; });
      const n = vis.length, w = n % 10 === 1 && n !== 11 ? "направление" : n % 10 > 1 && n % 10 < 5 && (n < 10 || n > 20) ? "направления" : "направлений";
      out.textContent = who || goal ? `${n} ${w} ${say[who] || ""}. Возраст и свободные места уточните у администратора.` : "";
      now = ""; pick(vis[0]);
    };
    form.addEventListener("change", apply);
    if ([...form.querySelectorAll("input")].some((i) => i.checked && i.value)) apply();
  }
} else { const s = document.querySelector("[data-floor]"); if (s) draw(s); }
