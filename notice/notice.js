// 화면 그림을 칸 너비에 맞추고, 누르면 크게 보여 줌
(() => {
  const W = 1920;
  const fit = () => {
    document.querySelectorAll(".shot-frame").forEach((f) => {
      f.style.setProperty("--z", (f.clientWidth / W).toFixed(4));
    });
  };
  fit();
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(document.body);
  else window.addEventListener("resize", fit);

  const dlg = document.querySelector(".pn-zoom");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const body = dlg.querySelector(".pn-zoom-body");
  const open = (fig) => {
    const scr = fig.querySelector(".scr");
    if (!scr) return;
    body.replaceChildren(scr.cloneNode(true));
    dlg.setAttribute("aria-label", "크게 보기: " + (fig.querySelector(".shot-cap")?.textContent || "화면"));
    dlg.showModal();
    body.style.setProperty("--z", Math.min(1, body.clientWidth / (W + 24)).toFixed(4));
  };
  document.addEventListener("click", (e) => {
    const hit = e.target.closest(".shot-open, .shot-frame");
    if (hit) open(hit.closest(".shot"));
  });
  dlg.addEventListener("close", () => body.replaceChildren());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
})();
