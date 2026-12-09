(() => {
  const menuBtn = document.querySelector("[data-menu-btn]");
  const menu = document.querySelector("[data-menu]");

  if (menuBtn && menu) {
    const label = menuBtn.querySelector("[data-menu-label]");

    const setMenu = (open) => {
      menu.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      if (label) label.textContent = open ? "Закрыть" : "Меню";
    };

    menuBtn.addEventListener("click", () => {
      setMenu(!menu.classList.contains("open"));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (!menu.classList.contains("open")) return;
      if (menu.contains(event.target) || menuBtn.contains(event.target)) return;
      setMenu(false);
    });

    const wide = window.matchMedia("(min-width: 821px)");
    if (wide.addEventListener) {
      wide.addEventListener("change", (event) => {
        if (event.matches) setMenu(false);
      });
    }
  }

  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const successId = form.getAttribute("data-success");
      const success = successId ? document.getElementById(successId) : null;
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    });
  });
})();
