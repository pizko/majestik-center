// Фото и подпись вступают по очереди, один раз. Прячем только то, что ещё ниже экрана; без JS всё видно сразу.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const els = [...document.querySelectorAll(".tile, .scene > *, .team > *, .since > *")].filter((e) => e.getBoundingClientRect().top > innerHeight);
  els.forEach((e) => e.classList.add("wait"));
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e, i) => { io.unobserve(e.target); setTimeout(() => e.target.classList.remove("wait"), i * 80); }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e) => io.observe(e));
}
