(() => {
  const $ = (id) => document.getElementById(id);
  const drawer = $("drawer"), scrim = $("scrim"), btn = $("btnMenu");
  const set = (open) => {
    drawer.classList.toggle("open", open);
    drawer.inert = !open;
    scrim.hidden = !open;
    btn.setAttribute("aria-expanded", open);
  };
  btn.addEventListener("click", () => set(true));
  scrim.addEventListener("click", () => set(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  drawer.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.tab) $("sectionName").textContent = b.textContent.trim();
    set(false);
  });
  $("fileInput").addEventListener("change", (e) => { set(false); });
})();
