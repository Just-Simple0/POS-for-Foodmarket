// 화면 그림을 누르면 크게 보여 줌
(() => {
  const dlg = document.querySelector(".pn-zoom");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const body = dlg.querySelector(".pn-zoom-body");
  const label = (fig) => "크게 보기: " + (fig.querySelector(".shot-cap")?.textContent || "화면");
  document.querySelectorAll(".shot").forEach((f) => f.querySelector(".shot-open")?.setAttribute("aria-label", label(f)));
  const open = (fig) => {
    const src = fig.querySelector("img");
    if (!src) return;
    const img = new Image(+src.getAttribute("width"), +src.getAttribute("height"));
    img.src = src.src;
    img.alt = src.alt;
    img.style.setProperty("--w", src.getAttribute("width") + "px");
    body.replaceChildren(img);
    dlg.setAttribute("aria-label", label(fig));
    dlg.showModal();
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
