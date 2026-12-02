// Dropdowns in the top bar: language picker and quick navigation menu.
(function () {
  const dds = document.querySelectorAll(".dd");

  function close(dd) {
    dd.classList.remove("open");
    dd.querySelector(".dd-btn").setAttribute("aria-expanded", "false");
  }
  function closeAll(except) { dds.forEach(d => { if (d !== except) close(d); }); }

  dds.forEach(dd => {
    const btn = dd.querySelector(".dd-btn");
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const open = !dd.classList.contains("open");
      closeAll(dd);
      dd.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    // Choosing an item closes the menu
    dd.querySelectorAll(".dd-menu a, .dd-menu button").forEach(item =>
      item.addEventListener("click", () => close(dd)));
  });

  document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeAll(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
})();
