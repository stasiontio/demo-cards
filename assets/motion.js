(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const groups = [
    ".hero-copy > *",
    ".hero-grid > *",
    ".hero-art",
    ".hero-side",
    ".poster > *",
    ".poster-bottom > *",
    ".lead > *",
    ".lead-aside > *",
    ".mast-copy > *",
    ".facts",
    ".section-head",
    ".steps > *",
    ".demos > *",
    ".price-row",
    ".modules > *",
    ".bundles > *",
    ".price-list > *",
    ".lines-grid > div > *",
    ".support > *",
    ".terms > *",
    ".review-grid > *",
    ".review-list > *",
    ".master-grid > *",
    ".service-list > *",
    ".gallery > *",
    ".principles > *",
    ".menu-columns > *",
    ".menu-col > *",
    ".story-grid > *",
    ".booking-grid > *",
    ".booking-inner > *",
    ".philosophy > *",
    ".faq details",
    ".contact-band > *",
    ".cta > *",
    ".receipt",
    ".price-cta",
    ".index-card",
    ".ticker",
    ".dateline",
    ".mediums",
    ".login-copy",
    ".login-form",
    ".editor-grid > *",
    ".translate-grid > *",
    ".how-steps > *",
    ".feature-grid > *",
    ".editable-grid > *",
    ".footer-grid > *",
    ".colophon-grid > *"
  ];

  const addReveal = (el, index) => {
    if (!el || el.hasAttribute("data-reveal")) return;
    el.setAttribute("data-reveal", "");
    if (index) el.style.setProperty("--reveal-delay", String(Math.min(index, 6)));
  };

  groups.forEach((selector) => {
    let index = 0;
    document.querySelectorAll(selector).forEach((el) => {
      addReveal(el, index);
      index += 1;
    });
  });

  // Anything still plain at the top level of main gets one gentle entrance.
  document.querySelectorAll("main > section, main > .marquee, main > .dateline, main > .mediums").forEach((el) => {
    if (!el.hasAttribute("data-reveal") && !el.querySelector("[data-reveal]")) {
      addReveal(el, 0);
    }
  });

  if (reduce || !("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  } else {
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
  }

  // Thin reading-progress line.
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  let frame = 0;
  const update = () => {
    frame = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.setProperty("--p", String(progress));
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();

  // Back button on inner pages. On the home page without history it is useless.
  const isHome = /(^|\/)index\.html$/.test(window.location.pathname) || window.location.pathname.endsWith("/");
  if (!(isHome && window.history.length <= 1)) {
    const back = document.createElement("button");
    back.type = "button";
    back.className = "back-btn";
    back.setAttribute("aria-label", "Вернуться на предыдущую страницу");
    back.innerHTML = '<span aria-hidden="true">←</span> Назад';
    back.addEventListener("click", () => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "index.html";
      }
    });
    document.body.appendChild(back);
  }
})();
