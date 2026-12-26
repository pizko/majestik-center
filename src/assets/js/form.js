// Форма заявки. Пока обработчик не подключён, данные никуда не уходят (деморежим).
import { goal } from "./analytics.js";
const form = document.querySelector("[data-trial]");
const rules = { name: (f) => f.value.trim().length > 1, tel: (f) => /^[78]?\d{10}$/.test(f.value.replace(/\D/g, "")), ok: (f) => f.checked };
const test = (k) => { const f = form.elements[k], good = rules[k](f); f.setAttribute("aria-invalid", !good); form.querySelector("#e-" + k).hidden = good; return good; };
const key = "majestik-direction", dir = form.elements.direction;
try { if (!dir.value && sessionStorage.getItem(key)) dir.value = sessionStorage.getItem(key); } catch {}
dir.addEventListener("change", () => { try { sessionStorage.setItem(key, dir.value); } catch {} });
form.addEventListener("focusin", () => goal("trial_start"), { once: true });
for (const k in rules) form.elements[k].addEventListener("change", () => { if (form.elements[k].hasAttribute("aria-invalid")) test(k); });
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const bad = Object.keys(rules).filter((k) => !test(k)), done = form.querySelector(".form-done");
  done.hidden = bad.length > 0; if (bad.length) form.elements[bad[0]].focus(); else done.focus();
});
document.querySelectorAll("[data-set-direction]").forEach((b) => b.addEventListener("click", () => {
  dir.value = b.dataset.setDirection; dir.dispatchEvent(new Event("change")); goal("group_select", { id: dir.value });
  document.getElementById("zapis").scrollIntoView(); form.elements.name.focus({ preventScroll: true });
}));
