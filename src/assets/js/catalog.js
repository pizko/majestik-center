// Фильтр направлений: детям, взрослым, для пары
const form = document.querySelector("[data-picker]"), rows = [...document.querySelectorAll(".tile")], out = document.querySelector("[data-result]");
if (form) {
  const apply = () => { const who = form.elements.who.value; let n = 0; rows.forEach((r) => { r.hidden = !!who && !r.dataset.who.split(" ").includes(who); if (!r.hidden) n++; }); out.textContent = `Показано направлений: ${n}`; };
  form.addEventListener("change", apply); if (form.elements.who.value) apply();
}
