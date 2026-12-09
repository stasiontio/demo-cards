/* In-place RU / RO / EN language switch for every page.
   Works by translating text nodes and a small set of attributes from Russian
   source strings. The Russian source is remembered per node, so switching
   languages back and forth is lossless, and content re-rendered by page
   scripts (the dashboard) is translated as it appears. */
(() => {
  "use strict";

  const LANGS = ["ru", "ro", "en"];
  const STORAGE_KEY = "money-lang";
  const PAGE_NAMES = {
    "index.html": "index",
    "demo-barber.html": "barber",
    "demo-cafe.html": "cafe",
    "demo-salon.html": "salon",
    "demo-cabinet.html": "cabinet"
  };

  const filename = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const page = PAGE_NAMES[filename] || "index";
  const data = window.I18N_DATA || {};
  const entries = (data.common || [])
    .concat(data[page] || [])
    .concat(data[page + "Extra"] || []);

  const maps = { ro: new Map(), en: new Map() };
  entries.forEach((entry) => {
    if (!Array.isArray(entry) || entry.length < 3) return;
    const ru = entry[0];
    const ro = entry[1];
    const en = entry[2];
    if (ru && ro && ro !== ru) maps.ro.set(ru, ro);
    if (ru && en && en !== ru) maps.en.set(ru, en);
  });

  const LABELS = {
    ru: "Язык сайта",
    ro: "Limba site-ului",
    en: "Site language"
  };

  const safeStorage = {
    get() {
      try { return window.localStorage.getItem(STORAGE_KEY); } catch (error) { return null; }
    },
    set(value) {
      try { window.localStorage.setItem(STORAGE_KEY, value); } catch (error) { /* private mode */ }
    }
  };

  function initialLang() {
    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.includes(fromQuery)) return fromQuery;
    const stored = safeStorage.get();
    if (LANGS.includes(stored)) return stored;
    return "ru";
  }

  let lang = initialLang();
  let suppress = false;
  const baseTitle = document.title;
  const textState = new WeakMap();
  const attrState = new WeakMap();

  const plural = (count, langCode, one, many) => (count === 1 ? one : many);

  function issueLanguage(name, langCode) {
    const table = {
      ro: { "русский": "rusă", "румынский": "română", "английский": "engleză" },
      en: { "русский": "Russian", "румынский": "Romanian", "английский": "English" }
    };
    return (table[langCode] && table[langCode][name]) || name;
  }

  function translateIssue(issue, langCode) {
    let match;
    if ((match = issue.match(/^Меню: у «(.+)» нет названия \((.+)\)$/))) {
      return langCode === "ro"
        ? `Meniu: „${match[1]}” nu are denumire (${issueLanguage(match[2], langCode)})`
        : `Menu: “${match[1]}” has no name (${issueLanguage(match[2], langCode)})`;
    }
    if ((match = issue.match(/^Меню: у «(.+)» нет описания \((.+)\)$/))) {
      return langCode === "ro"
        ? `Meniu: „${match[1]}” nu are descriere (${issueLanguage(match[2], langCode)})`
        : `Menu: “${match[1]}” has no description (${issueLanguage(match[2], langCode)})`;
    }
    if ((match = issue.match(/^Акции: «(.+)» не переведена на RO и EN$/))) {
      return langCode === "ro"
        ? `Promoții: „${match[1]}” nu este tradusă în RO și EN`
        : `Offers: “${match[1]}” is not translated into RO and EN`;
    }
    if ((match = issue.match(/^Тексты: «(.+)» — пусто \((.+)\)$/))) {
      return langCode === "ro"
        ? `Texte: „${match[1]}” — gol (${issueLanguage(match[2], langCode)})`
        : `Copy: “${match[1]}” — empty (${issueLanguage(match[2], langCode)})`;
    }
    return issue;
  }

  const ACTIVITY_ACTIONS = new Set([
    "Публикация на сайт",
    "Позиция сохранена",
    "Перевод RU → RO/EN",
    "Фото загружено",
    "Акция создана",
    "Тексты сохранены",
    "Возврат версии"
  ]);

  const PATTERNS = [
    {
      re: /^(.+?) · (.+)$/,
      make: (m, l) => (ACTIVITY_ACTIONS.has(m[1])
        ? `${translate(m[1], l)} · ${translate(m[2], l)}`
        : null)
    },
    {
      re: /^(\d+) (позиция|позиции|позиций)$/,
      make: (m, l) => `${m[1]} ${l === "ro" ? plural(Number(m[1]), l, "poziție", "poziții") : plural(Number(m[1]), l, "item", "items")}`
    },
    {
      re: /^(\d+) фото$/,
      make: (m, l) => `${m[1]} ${l === "ro" ? plural(Number(m[1]), l, "fotografie", "fotografii") : plural(Number(m[1]), l, "photo", "photos")}`
    },
    {
      re: /^Меню: (\d+) поз\. без перевода$/,
      make: (m, l) => l === "ro" ? `Meniu: ${m[1]} poz. fără traducere` : `Menu: ${m[1]} items untranslated`
    },
    {
      re: /^Меню: (\d+) позиций, переводы заполнены$/,
      make: (m, l) => l === "ro" ? `Meniu: ${m[1]} poziții, traduceri complete` : `Menu: ${m[1]} items, translations complete`
    },
    {
      re: /^Категории: (\d+), все на трёх языках$/,
      make: (m, l) => l === "ro" ? `Categorii: ${m[1]}, toate în trei limbi` : `Categories: ${m[1]}, all in three languages`
    },
    {
      re: /^Акции: (\d+) без перевода$/,
      make: (m, l) => l === "ro" ? `Promoții: ${m[1]} fără traducere` : `Offers: ${m[1]} untranslated`
    },
    {
      re: /^Акции: (\d+) активных, все переведены$/,
      make: (m, l) => l === "ro" ? `Promoții: ${m[1]} active, toate traduse` : `Offers: ${m[1]} active, all translated`
    },
    {
      re: /^Тексты: (\d+) ключей без перевода$/,
      make: (m, l) => l === "ro" ? `Texte: ${m[1]} chei fără traducere` : `Copy: ${m[1]} keys untranslated`
    },
    {
      re: /^Тексты: (\d+) ключей на трёх языках$/,
      make: (m, l) => l === "ro" ? `Texte: ${m[1]} chei în trei limbi` : `Copy: ${m[1]} keys in three languages`
    },
    {
      re: /^Публикация: версия #(\d+)$/,
      make: (m, l) => l === "ro" ? `Publicare: versiunea #${m[1]}` : `Publishing: version #${m[1]}`
    },
    {
      re: /^версия #(\d+)$/,
      make: (m, l) => l === "ro" ? `versiunea #${m[1]}` : `version #${m[1]}`
    },
    {
      re: /^К версии #(\d+)$/,
      make: (m, l) => l === "ro" ? `La versiunea #${m[1]}` : `To version #${m[1]}`
    },
    {
      re: /^к версии #(\d+)$/,
      make: (m, l) => l === "ro" ? `la versiunea #${m[1]}` : `to version #${m[1]}`
    },
    {
      re: /^Режим: (сразу на сайте|черновик, потом публикация)\.$/,
      make: (m, l) => {
        const value = m[1] === "сразу на сайте"
          ? (l === "ro" ? "imediat pe site" : "live on the site")
          : (l === "ro" ? "ciornă, apoi publicare" : "draft, then publish");
        return l === "ro" ? `Mod: ${value}.` : `Mode: ${value}.`;
      }
    },
    {
      re: /^Последняя публикация: (сегодня, \d{2}:\d{2}) · версия #(\d+)\.$/,
      make: (m, l) => {
        const when = l === "ro" ? m[1].replace("сегодня", "azi") : m[1].replace("сегодня", "today");
        return l === "ro"
          ? `Ultima publicare: ${when} · versiunea #${m[2]}.`
          : `Last publish: ${when} · version #${m[2]}.`;
      }
    },
    {
      re: /^Возврат выполнен: сайт вернулся к версии #(\d+)\.$/,
      make: (m, l) => l === "ro"
        ? `Revenire efectuată: site-ul a revenit la versiunea #${m[1]}.`
        : `Rollback done: the site is back on version #${m[1]}.`
    },
    {
      re: /^Демо-версия: (.+) будет работать в полном кабинете\.$/,
      make: (m, l) => {
        const feature = translate(m[1], l) || m[1];
        return l === "ro"
          ? `Versiune demo: ${feature} va funcționa în cabinetul complet.`
          : `Demo version: ${feature} will work in the full dashboard.`;
      }
    },
    {
      re: /^Публикация невозможна: (.+)$/,
      make: (m, l) => l === "ro"
        ? `Publicarea nu este posibilă: ${translateIssue(m[1], l)}`
        : `Publishing is not possible: ${translateIssue(m[1], l)}`
    },
    {
      re: /^Сохранено, но не опубликовано: (.+)$/,
      make: (m, l) => l === "ro"
        ? `Salvat, dar nepublicat: ${translateIssue(m[1], l)}`
        : `Saved but not published: ${translateIssue(m[1], l)}`
    },
    {
      re: /^Режим публикации: (черновик|сразу на сайте)\.$/,
      make: (m, l) => {
        const value = m[1] === "черновик"
          ? (l === "ro" ? "ciornă" : "draft")
          : (l === "ro" ? "imediat pe site" : "live on the site");
        return l === "ro" ? `Mod de publicare: ${value}.` : `Publishing mode: ${value}.`;
      }
    },
    {
      re: /^(.+) И ещё (\d+)\.$/,
      make: (m, l) => l === "ro"
        ? `${translateIssue(m[1], l)} Și încă ${m[2]}.`
        : `${translateIssue(m[1], l)} And ${m[2]} more.`
    },
    {
      re: /^Меню: сохранена «(.+)»$/,
      make: (m, l) => l === "ro" ? `Meniu: „${m[1]}” salvată` : `Menu: “${m[1]}” saved`
    },
    {
      re: /^Тексты: сохранён «(.+)»$/,
      make: (m, l) => l === "ro" ? `Texte: „${m[1]}” salvat` : `Copy: “${m[1]}” saved`
    },
    {
      re: /^приоритет (\d+)$/,
      make: (m, l) => l === "ro" ? `prioritate ${m[1]}` : `priority ${m[1]}`
    },
    {
      re: /^(\d+) поз\. · (\d+) лей$/,
      make: (m, l) => l === "ro" ? `${m[1]} poz. · ${m[2]} lei` : `${m[1]} items · ${m[2]} lei`
    },
    {
      re: /^Фото (#[0-9a-fA-F]{3,8})$/,
      make: (m, l) => l === "ro" ? `Foto ${m[1]}` : `Photo ${m[1]}`
    },
    {
      re: /^сегодня, (\d{2}:\d{2})$/,
      make: (m, l) => l === "ro" ? `azi, ${m[1]}` : `today, ${m[1]}`
    }
  ];

  function translate(source, langCode) {
    if (!source || langCode === "ru") return source;
    const exact = maps[langCode] && maps[langCode].get(source);
    if (exact != null && exact !== "") return exact;
    for (let index = 0; index < PATTERNS.length; index += 1) {
      const match = source.match(PATTERNS[index].re);
      if (match) {
        const result = PATTERNS[index].make(match, langCode);
        if (result != null) return result;
      }
    }
    if (/\d[\d\s ]*\s*лей(?![А-Яа-яЁё])/.test(source)) {
      return source.replace(/(\d[\d\s ]*?)\s*лей(?![А-Яа-яЁё])/g, (match, number) => (
        `${number.replace(/\s+$/, "")} lei`
      ));
    }
    return source;
  }

  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TEXTAREA"]);
  const ATTRS = ["placeholder", "aria-label", "title", "alt", "label"];

  function isInsideSwitch(element) {
    return Boolean(element && element.closest && element.closest(".lang-switch"));
  }

  function translateTextNode(node) {
    const raw = node.nodeValue;
    if (raw == null) return;
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const core = raw.slice(lead.length, raw.length - trail.length);
    if (!core) return;
    let record = textState.get(node);
    let source;
    if (!record) source = core;
    else if (raw === record.out) source = record.src;
    else source = core;
    const outCore = lang === "ru" ? source : translate(source, lang);
    const out = lead + outCore + trail;
    if (out !== raw) {
      suppress = true;
      node.nodeValue = out;
      suppress = false;
    }
    textState.set(node, { src: source, out });
  }

  function translateAttribute(element, attr) {
    if (!element.getAttribute || !element.hasAttribute(attr)) return;
    if (isInsideSwitch(element)) return;
    const raw = element.getAttribute(attr);
    if (raw == null) return;
    let records = attrState.get(element);
    if (!records) {
      records = {};
      attrState.set(element, records);
    }
    const record = records[attr];
    let source;
    if (!record) source = raw;
    else if (raw === record.out) source = record.src;
    else source = raw;
    const out = lang === "ru" ? source : translate(source, lang);
    if (out !== raw) {
      suppress = true;
      element.setAttribute(attr, out);
      suppress = false;
    }
    records[attr] = { src: source, out };
  }

  function walkText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
        if (isInsideSwitch(parent)) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_SKIP;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node = walker.nextNode();
    while (node) {
      translateTextNode(node);
      node = walker.nextNode();
    }
  }

  function walkAttributes(root) {
    const scope = root && root.querySelectorAll ? root : root && root.parentElement;
    if (!scope || !scope.querySelectorAll) return;
    const elements = [];
    if (scope.nodeType === 1) elements.push(scope);
    scope.querySelectorAll(ATTRS.map((attr) => `[${attr}]`).join(",")).forEach((element) => {
      elements.push(element);
    });
    elements.forEach((element) => {
      ATTRS.forEach((attr) => translateAttribute(element, attr));
    });
  }

  function applyTitle() {
    const title = document.querySelector("title");
    if (!title) return;
    const out = lang === "ru" ? baseTitle : translate(baseTitle, lang);
    document.title = out;
    if (title.textContent !== out) title.textContent = out;
  }

  function updateButtons() {
    document.querySelectorAll("[data-site-lang]").forEach((button) => {
      const active = button.dataset.siteLang === lang;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
    });
    const group = document.querySelector(".lang-switch");
    if (group) group.setAttribute("aria-label", LABELS[lang]);
  }

  function applyAll() {
    document.documentElement.lang = lang;
    applyTitle();
    walkText(document.body);
    walkAttributes(document.body);
    updateButtons();
  }

  function updateUrl() {
    try {
      const url = new URL(window.location.href);
      if (lang === "ru") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.href);
    } catch (error) {
      /* file:// or blocked history API */
    }
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    safeStorage.set(next);
    updateUrl();
    applyAll();
  }

  function makeSwitcher() {
    const group = document.createElement("div");
    group.className = "lang-switch";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", LABELS[lang]);
    LANGS.forEach((code) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.siteLang = code;
      button.textContent = code.toUpperCase();
      button.setAttribute("aria-pressed", String(code === lang));
      button.setAttribute("aria-label", code === "ru" ? "Русский" : code === "ro" ? "Română" : "English");
      button.classList.toggle("is-active", code === lang);
      group.appendChild(button);
    });
    group.addEventListener("click", (event) => {
      const button = event.target.closest("[data-site-lang]");
      if (button) setLang(button.dataset.siteLang);
    });
    document.body.appendChild(group);

    const style = document.createElement("style");
    style.textContent = `
      .lang-switch{position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:160;display:inline-flex;align-items:center;gap:.15rem;padding:.3rem .4rem;border:1px solid rgba(128,128,128,.38);border-radius:999px;background:rgba(128,128,128,.12);color:inherit;font-family:var(--font-mono,ui-monospace,monospace);font-size:.62rem;letter-spacing:.08em;line-height:1;text-transform:uppercase;box-shadow:0 8px 22px rgba(0,0,0,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);user-select:none}
      .lang-switch button{appearance:none;border:0;border-radius:999px;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;line-height:1;padding:.38rem .42rem;cursor:pointer;opacity:.55;transition:opacity .15s ease,background-color .15s ease}
      .lang-switch button:hover{opacity:.9}
      .lang-switch button.is-active{opacity:1;background:rgba(128,128,128,.28)}
      @media (max-width:560px){.lang-switch{font-size:.58rem;padding:.26rem .34rem}.lang-switch button{padding:.34rem .36rem}}
      @media (prefers-reduced-motion:reduce){.lang-switch button{transition:none}}
    `;
    document.head.appendChild(style);
  }

  const observer = new MutationObserver((mutations) => {
    if (suppress || lang === "ru") return;
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") {
        translateTextNode(mutation.target);
        return;
      }
      if (mutation.type === "attributes") {
        if (mutation.attributeName && ATTRS.includes(mutation.attributeName)) {
          translateAttribute(mutation.target, mutation.attributeName);
        }
        return;
      }
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 3) translateTextNode(node);
        else if (node.nodeType === 1) {
          walkText(node);
          walkAttributes(node);
        }
      });
    });
  });

  function init() {
    makeSwitcher();
    applyAll();
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
    document.addEventListener("i18n:refresh", applyAll);
  }

  window.I18N = {
    setLang,
    refresh: applyAll,
    translate,
    get lang() { return lang; },
    get available() { return LANGS.slice(); }
  };

  init();
})();
