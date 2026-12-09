(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const LANG_LABEL = { ru: "русский", ro: "румынский", en: "английский" };
  const TRANSLATE_DEMO_NOTE = "ИИ-перевод доступен с подключением опции «ИИ-перевод» — 150 лей/мес. В демо перевод не выполняется.";
  const CATEGORY_ORDER = ["rolls", "pizza", "burgers", "drinks", "desserts"];

  const TAB_LABELS = {
    overview: "Обзор",
    menu: "Меню и цены",
    media: "Фото",
    content: "Тексты",
    contacts: "Контакты",
    promos: "Акции",
    orders: "Заказы",
    publish: "Публикация",
    journal: "История действий",
    settings: "Настройки"
  };

  const CATEGORIES = [
    { id: "rolls", ru: "Роллы", ro: "Rulouri", en: "Rolls" },
    { id: "pizza", ru: "Пицца", ro: "Pizza", en: "Pizza" },
    { id: "burgers", ru: "Бургеры", ro: "Burgeri", en: "Burgers" },
    { id: "drinks", ru: "Напитки", ro: "Băuturi", en: "Drinks" },
    { id: "desserts", ru: "Десерты", ro: "Deserturi", en: "Desserts" }
  ];

  const ITEMS = [
    {
      id: 1, cat: "rolls", price: 115, color: "#d9a066", visible: true,
      roDesc: "somon, brânză cremoasă, castravete",
      enDesc: "salmon, cream cheese, cucumber",
      texts: {
        ru: { name: "Филадельфия с лососем", desc: "лосось, сливочный сыр, огурец" },
        ro: { name: "Филадельфия с лососем", desc: "somon, brânză cremoasă, castravete" },
        en: { name: "Филадельфия с лососем", desc: "salmon, cream cheese, cucumber" }
      }
    },
    {
      id: 2, cat: "rolls", price: 125, color: "#e0b07f", visible: true,
      roDesc: "crab, avocado, icre tobiko",
      enDesc: "crab, avocado, tobiko caviar",
      texts: {
        ru: { name: "Калифорния с крабом", desc: "краб, авокадо, икра тобико" },
        ro: { name: "Калифорния с крабом", desc: "crab, avocado, icre tobiko" },
        en: { name: "Калифорния с крабом", desc: "crab, avocado, tobiko caviar" }
      }
    },
    {
      id: 3, cat: "rolls", price: 145, color: "#c98a5e", visible: true,
      roDesc: "anghilă, brânză cremoasă, sos unagi",
      enDesc: "eel, cream cheese, unagi sauce",
      texts: {
        ru: { name: "Запечённый ролл с угрём", desc: "угорь, сливочный сыр, соус унаги" },
        ro: { name: "Запечённый ролл с угрём", desc: "anghilă, brânză cremoasă, sos unagi" },
        en: { name: "Запечённый ролл с угрём", desc: "eel, cream cheese, unagi sauce" }
      }
    },
    {
      id: 4, cat: "pizza", price: 120, color: "#d98b5f", visible: true,
      roDesc: "roșii, mozzarella, busuioc",
      enDesc: "tomatoes, mozzarella, basil",
      texts: {
        ru: { name: "Пицца Маргарита", desc: "томаты, моцарелла, базилик" },
        ro: { name: "Пицца Маргарита", desc: "roșii, mozzarella, busuioc" },
        en: { name: "Пицца Маргарита", desc: "tomatoes, mozzarella, basil" }
      }
    },
    {
      id: 5, cat: "pizza", price: 140, color: "#b85c4a", visible: true,
      roDesc: "salam picant, mozzarella, sos de roșii",
      enDesc: "spicy salami, mozzarella, tomato sauce",
      texts: {
        ru: { name: "Пицца Пепперони", desc: "острая салями, моцарелла, томатный соус" },
        ro: { name: "Пицца Пепперони", desc: "salam picant, mozzarella, sos de roșii" },
        en: { name: "Пицца Пепперони", desc: "spicy salami, mozzarella, tomato sauce" }
      }
    },
    {
      id: 6, cat: "burgers", price: 160, color: "#d4a373", visible: true,
      roDesc: "orez, somon, brânză cremoasă, sos",
      enDesc: "rice, salmon, cream cheese, sauce",
      texts: {
        ru: { name: "Суши-бургер с лососем", desc: "рис, лосось, сливочный сыр, соус" },
        ro: { name: "Суши-бургер с лососем", desc: "orez, somon, brânză cremoasă, sos" },
        en: { name: "Суши-бургер с лососем", desc: "rice, salmon, cream cheese, sauce" }
      }
    },
    {
      id: 7, cat: "drinks", price: 45, color: "#c9a27a", visible: true,
      roDesc: "espresso dublu, lapte 3,2%",
      enDesc: "double espresso, milk 3.2%",
      texts: {
        ru: { name: "Флэт уайт", desc: "двойной эспрессо, молоко 3,2%" },
        ro: { name: "Флэт уайт", desc: "espresso dublu, lapte 3,2%" },
        en: { name: "Флэт уайт", desc: "double espresso, milk 3.2%" }
      }
    },
    {
      id: 8, cat: "desserts", price: 65, color: "#e2c079", visible: true,
      roDesc: "brânză cremoasă, blat fraged, fructe de pădure",
      enDesc: "cream cheese, shortbread base, berries",
      texts: {
        ru: { name: "Чизкейк", desc: "сливочный сыр, песочная основа, ягоды" },
        ro: { name: "Чизкейк", desc: "brânză cremoasă, blat fraged, fructe de pădure" },
        en: { name: "Чизкейк", desc: "cream cheese, shortbread base, berries" }
      }
    }
  ];

  const TEXTS = [
    {
      id: "hero.title", label: "Главный экран · заголовок",
      ru: "Суши, роллы и пицца с доставкой",
      ro: "Sushi, rulouri și pizza cu livrare",
      en: "Sushi, rolls and pizza delivered"
    },
    {
      id: "hero.lede", label: "Главный экран · подзаголовок",
      ru: "Готовим после заказа. Доставка по Бельцам — 45 минут.",
      ro: "Gătim după comandă. Livrare în Bălți — 45 de minute.",
      en: "We cook to order. Delivery in Bălți — 45 minutes."
    },
    {
      id: "about.title", label: "О кафе · заголовок",
      ru: "Свежая рыба и тесто каждый день",
      ro: "Pește proaspăt și aluat în fiecare zi",
      en: "Fresh fish and dough every day"
    },
    {
      id: "about.text", label: "О кафе · текст",
      ru: "Работаем с 2019 года. Рис, рыбу и соусы готовим сами, пиццу собираем после заказа.",
      ro: "Lucrăm din 2019. Orezul, peștele și sosurile le pregătim singuri, pizza o asamblăm după comandă.",
      en: "We have worked since 2019. We prepare rice, fish and sauces ourselves and assemble pizza to order."
    },
    {
      id: "footer.note", label: "Футер · доставка",
      ru: "Доставка ежедневно с 10:00 до 21:30. Бесплатно от 500 лей.",
      ro: "Livrare zilnic de la 10:00 la 21:30. Gratuit de la 500 lei.",
      en: "Delivery daily from 10:00 to 21:30. Free from 500 lei."
    },
    {
      id: "meta.description", label: "Метаданные · описание",
      ru: "Суши, роллы, пицца и бургеры с доставкой по Бельцам.",
      ro: "Sushi, rulouri, pizza și burgeri cu livrare în Bălți.",
      en: "Sushi, rolls, pizza and burgers delivered in Bălți."
    },
    {
      id: "contacts.title", label: "Контакты · заголовок",
      ru: "Контакты", ro: "Contacte", en: "Contacts"
    },
    {
      id: "contacts.note", label: "Контакты · доставка",
      ru: "Доставка по Бельцам. Самовывоз — ул. Пушкина, 8.",
      ro: "Livrare în Bălți. Ridicare personală — str. Pușkin, 8.",
      en: "Delivery in Bălți. Pickup — 8 Pushkin Street."
    }
  ];

  const PROMOS = [
    {
      id: 1, title: "2+1 на роллы", type: "2+1", dates: "09.12–31.12", priority: 10,
      featured: true, archived: false, translated: true,
      desc: "Каждые три ролла из набора — один в подарок."
    },
    {
      id: 2, title: "−15% на пиццу", type: "Процент на категорию", dates: "01.12–15.12", priority: 5,
      featured: false, archived: false, translated: true,
      desc: "Скидка на всю пиццу до 15 декабря."
    },
    {
      id: 3, title: "Набор «Вечер»", type: "Фиксированная цена", dates: "без срока", priority: 3,
      featured: false, archived: true, translated: true,
      desc: "Два ролла, пицца и напиток по одной цене."
    }
  ];

  const PHOTOS = [
    { id: 1, color: "#d9a066", url: "", name: "филадельфия.jpg" },
    { id: 2, color: "#e0b07f", url: "", name: "калифорния.jpg" },
    { id: 3, color: "#c98a5e", url: "", name: "угорь.jpg" },
    { id: 4, color: "#d98b5f", url: "", name: "маргарита.jpg" },
    { id: 5, color: "#b85c4a", url: "", name: "пепперони.jpg" },
    { id: 6, color: "#d4a373", url: "", name: "суши-бургер.jpg" },
    { id: 7, color: "#c9a27a", url: "", name: "флэт-уайт.jpg" },
    { id: 8, color: "#e2c079", url: "", name: "чизкейк.jpg" }
  ];

  const ORDERS = [
    {
      code: "SK-1042", time: "09.12 14:12", type: "Доставка", name: "Андрей",
      phone: "+373 69 123 456", address: "ул. Пушкина, 8, кв. 12",
      items: [{ qty: 2, name: "Филадельфия", sum: 230 }, { qty: 1, name: "Пицца Маргарита", sum: 120 }],
      total: 350, delivered: true
    },
    {
      code: "SK-1041", time: "09.12 13:40", type: "Самовывоз", name: "Мария",
      phone: "+373 68 222 111", address: "Самовывоз из кафе",
      items: [{ qty: 1, name: "Суши-бургер", sum: 160 }],
      total: 160, delivered: true
    },
    {
      code: "SK-1040", time: "09.12 12:05", type: "Доставка", name: "Игорь",
      phone: "+373 79 555 333", address: "ул. Достоевского, 4",
      items: [{ qty: 3, name: "Калифорния", sum: 375 }],
      total: 375, delivered: true
    },
    {
      code: "SK-1039", time: "08.12 20:18", type: "Доставка", name: "Ольга",
      phone: "+373 60 777 888", address: "ул. Индепенденцей, 12",
      items: [{ qty: 1, name: "Чизкейк", sum: 65 }, { qty: 2, name: "Флэт уайт", sum: 90 }],
      total: 155, delivered: false
    }
  ];

  const JOURNAL = [
    { time: "09.12 14:10", action: "Публикация на сайт", entity: "версия #42", author: "владелец" },
    { time: "09.12 13:55", action: "Позиция сохранена", entity: "Филадельфия с лососем", author: "владелец" },
    { time: "09.12 13:40", action: "Перевод RU → RO/EN", entity: "Меню", author: "владелец" },
    { time: "09.12 12:20", action: "Фото загружено", entity: "филадельфия.jpg", author: "владелец" },
    { time: "08.12 18:20", action: "Акция создана", entity: "2+1 на роллы", author: "владелец" },
    { time: "08.12 17:05", action: "Тексты сохранены", entity: "О кафе", author: "владелец" }
  ];

  const HISTORY = [
    { id: 42, time: "09.12.2026 14:10", kind: "публикация", note: "Цены на роллы", author: "владелец", current: true },
    { id: 41, time: "08.12.2026 18:20", kind: "публикация", note: "Новая акция 2+1", author: "владелец", current: false },
    { id: 40, time: "07.12.2026 12:05", kind: "публикация", note: "Тексты главной", author: "владелец", current: false },
    { id: 39, time: "06.12.2026 19:40", kind: "возврат", note: "К версии #37", author: "владелец", current: false }
  ];

  const state = {
    loggedIn: false,
    mode: "immediate",
    dirty: false,
    changes: [],
    publishedId: 42,
    publishedAt: "сегодня, 14:10",
    selectedItem: 0,
    selectedText: 0,
    selectedPhoto: 0,
    crop: { format: "square", zoom: 1, rotate: 0 },
    ordersEnabled: true
  };

  let editorPhoto = ITEMS[0].color;
  let toastTimer = 0;
  let countersDone = false;

  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

  const nowTime = () => new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit", minute: "2-digit", hour12: false
  }).format(new Date());

  const nowFull = () => new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: false
  }).format(new Date()).replace(",", "");

  const categoryOf = (id) => CATEGORIES.find((entry) => entry.id === id) || CATEGORIES[0];
  const findText = (id) => TEXTS.find((entry) => entry.id === id) || { ru: "", ro: "", en: "" };

  function demoOnly(feature) {
    toast(`Демо-версия: ${feature} будет работать в полном кабинете.`);
  }

  const itemReady = (item) => ["ru", "ro", "en"].every((lang) => (
    item.texts[lang] && item.texts[lang].name.trim() && item.texts[lang].desc.trim()
  ));

  const textReady = (text) => Boolean(text.ru.trim() && text.ro.trim() && text.en.trim());

  const itemName = (item) => (item.texts.ru.name || "Без названия").trim();

  function toast(message, isError) {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.toggle("is-error", Boolean(isError));
    node.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.classList.remove("show"), 3200);
  }

  function logAction(action, entity) {
    JOURNAL.unshift({ time: nowTime(), action, entity, author: "владелец" });
    if (JOURNAL.length > 40) JOURNAL.length = 40;
    renderJournal();
    renderOverview();
  }

  function addChange(text) {
    if (text) state.changes.push(text);
  }

  function translationIssues() {
    const issues = [];
    ITEMS.filter((item) => item.visible).forEach((item) => {
      ["ru", "ro", "en"].forEach((lang) => {
        if (!item.texts[lang].name.trim()) {
          issues.push(`Меню: у «${itemName(item)}» нет названия (${LANG_LABEL[lang]})`);
        }
        if (!item.texts[lang].desc.trim()) {
          issues.push(`Меню: у «${itemName(item)}» нет описания (${LANG_LABEL[lang]})`);
        }
      });
    });
    PROMOS.filter((promo) => !promo.archived && !promo.translated).forEach((promo) => {
      issues.push(`Акции: «${promo.title}» не переведена на RO и EN`);
    });
    TEXTS.forEach((text) => {
      ["ru", "ro", "en"].forEach((lang) => {
        if (!text[lang].trim()) issues.push(`Тексты: «${text.label}» — пусто (${LANG_LABEL[lang]})`);
      });
    });
    return issues;
  }

  function selectedItem() {
    return ITEMS[state.selectedItem] || ITEMS[0];
  }

  function readEditorDraft() {
    const item = selectedItem();
    if (!item) return null;
    const nameRu = $("#item-name-ru");
    if (!nameRu) return item;
    return {
      ...item,
      price: Number($("#item-price").value) || 0,
      visible: $("#item-visible").checked,
      color: editorPhoto,
      texts: {
        ru: { name: $("#item-name-ru").value, desc: $("#item-desc-ru").value },
        ro: { name: $("#item-name-ro").value, desc: $("#item-desc-ro").value },
        en: { name: $("#item-name-en").value, desc: $("#item-desc-en").value }
      }
    };
  }

  function currentItems() {
    return ITEMS.slice();
  }

  function renderCategoryOptions() {
    const filter = $("#category-filter");
    const itemSelect = $("#item-category");
    if (!filter || !itemSelect) return;
    const currentFilter = filter.value;
    const currentItem = itemSelect.value;
    filter.innerHTML = '<option value="">Все категории</option>' + CATEGORIES.map((cat) => (
      `<option value="${cat.id}">${esc(cat.ru)}</option>`
    )).join("");
    filter.value = currentFilter;
    itemSelect.innerHTML = CATEGORIES.map((cat) => (
      `<option value="${cat.id}">${esc(cat.ru)}</option>`
    )).join("");
    if (currentItem) itemSelect.value = currentItem;
  }

  function renderMenu() {
    const filter = $("#category-filter");
    const search = $("#menu-search");
    if (!filter || !search) return;
    const category = filter.value;
    const query = search.value.trim().toLowerCase();
    const rows = ITEMS
      .filter((item) => !category || item.cat === category)
      .filter((item) => !query || itemName(item).toLowerCase().includes(query))
      .sort((a, b) => a.price - b.price || a.id - b.id);

    $("#menu-count").textContent = `${rows.length} ${rows.length === 1 ? "позиция" : rows.length < 5 ? "позиции" : "позиций"}`;
    $("#menu-body").innerHTML = rows.map((item) => {
      const thumb = item.color || "#d9a066";
      const ready = itemReady(item);
      const selected = item === selectedItem();
      return `
        <tr data-id="${item.id}" class="${selected ? "is-selected" : ""}" tabindex="0">
          <td><span class="thumb" style="--thumb:${thumb}"></span></td>
          <td><strong>${esc(itemName(item))}</strong></td>
          <td>${esc(categoryOf(item.cat).ru)}</td>
          <td>${item.price} лей</td>
          <td>${item.visible ? '<span class="badge ok">видна</span>' : '<span class="badge">скрыта</span>'} ${ready ? '<span class="badge ok">RU / RO / EN</span>' : '<span class="badge warn">перевод</span>'}</td>
        </tr>`;
    }).join("") || '<tr><td colspan="5" class="muted">Ничего не найдено.</td></tr>';

    fillItemEditor();
    renderSitePreview();
  }

  function renderSwatches() {
    const target = $("#item-swatches");
    if (!target) return;
    const palette = ["#d9a066", "#e0b07f", "#c98a5e", "#d98b5f", "#b85c4a", "#d4a373", "#c9a27a", "#e2c079"];
    target.innerHTML = palette.map((color) => (
      `<button type="button" class="swatch ${color === editorPhoto ? "active" : ""}" data-color="${color}" style="background:${color}" aria-label="Фото ${color}"></button>`
    )).join("");
  }

  function fillItemEditor() {
    const item = selectedItem();
    if (!item) return;
    editorPhoto = item.color;
    $("#item-editor-title").textContent = itemName(item);
    $("#item-category").value = item.cat;
    $("#item-price").value = item.price;
    $("#item-visible").checked = item.visible;
    $("#item-name-ru").value = item.texts.ru.name;
    $("#item-desc-ru").value = item.texts.ru.desc;
    $("#item-name-ro").value = item.texts.ro.name;
    $("#item-desc-ro").value = item.texts.ro.desc;
    $("#item-name-en").value = item.texts.en.name;
    $("#item-desc-en").value = item.texts.en.desc;
    renderSwatches();
    renderItemBadge();
  }

  function renderItemBadge() {
    const badge = $("#item-ready");
    if (!badge) return;
    const draft = readEditorDraft();
    const ready = draft ? itemReady(draft) : false;
    badge.className = `badge ${ready ? "ok" : "warn"}`;
    badge.textContent = ready ? "RU / RO / EN" : "нет перевода";
  }

  function previewHtml(options) {
    const opts = options || {};
    return sitePageHtml({ limit: opts.limit || 99 });
  }

  function renderSitePreview() {
    const side = $("#site-preview");
    if (side) side.innerHTML = previewHtml({ compact: true, limit: 4 });
    const modal = $("#preview-site");
    if (modal && !$("#preview-modal").hidden) modal.innerHTML = previewHtml({ limit: 12 });
  }

  function updateStatus() {
    const issues = translationIssues();
    const blocked = state.dirty && issues.length > 0;
    const dirty = state.dirty && issues.length === 0;
    const statusText = blocked ? "Публикация заблокирована" : dirty ? "Есть правки" : "Опубликовано";
    const pill = $("#status-pill");
    const label = $("#publish-status");
    if (label) label.textContent = statusText;
    if (pill) {
      pill.classList.toggle("is-blocked", blocked);
      pill.classList.toggle("is-dirty", dirty);
    }

    const overviewStatus = $("#overview-status");
    if (overviewStatus) {
      overviewStatus.className = `badge ${blocked ? "danger" : dirty ? "warn" : "ok"}`;
      overviewStatus.textContent = statusText;
    }

    const notice = $("#app-notice");
    if (notice) {
      notice.hidden = !blocked;
      if (blocked && $("#app-notice-text")) {
        $("#app-notice-text").textContent = issues.length === 1
          ? issues[0]
          : `${issues[0]} И ещё ${issues.length - 1}.`;
      }
    }

    const readyBadge = $("#ready-badge");
    if (readyBadge) {
      readyBadge.className = `badge ${issues.length ? "warn" : "ok"}`;
      readyBadge.textContent = issues.length ? "Есть пробелы" : "Все переводы заполнены";
    }

    const publishNow = $("#publish-now");
    if (publishNow) publishNow.disabled = !state.dirty || issues.length > 0;

    const modeBadge = $("#publish-mode-badge");
    if (modeBadge) {
      modeBadge.className = `badge ${state.mode === "draft" ? "warn" : "ok"}`;
      modeBadge.textContent = state.mode === "draft" ? "черновик" : "сразу на сайте";
    }

    const settingsBadge = $("#settings-mode-badge");
    if (settingsBadge) {
      settingsBadge.className = `badge ${state.mode === "draft" ? "warn" : "ok"}`;
      settingsBadge.textContent = state.mode === "draft" ? "черновик" : "сразу на сайте";
    }

    const modeNote = $("#mode-note");
    if (modeNote) {
      modeNote.textContent = state.mode === "draft"
        ? "Правки сохраняются только в кабинете. На сайт они попадут после кнопки «Опубликовать»."
        : "Каждое сохранение публикуется сразу, если все переводы заполнены. Если нет — правки остаются черновиком, а сайт показывает прошлую публикацию.";
    }

    const overviewMode = $("#overview-mode");
    if (overviewMode) {
      overviewMode.textContent = `Режим: ${state.mode === "draft" ? "черновик, потом публикация" : "сразу на сайте"}.`;
    }

    const overviewPublish = $("#overview-publish-text");
    if (overviewPublish) {
      overviewPublish.textContent = `Последняя публикация: ${state.publishedAt} · версия #${state.publishedId}.`;
    }

    $$("[data-mode]").forEach((button) => {
      button.classList.toggle("active", button.dataset.mode === state.mode);
    });
    $$("[data-mode-group]").forEach((group) => {
      group.dataset.active = state.mode;
    });

    renderItemBadge();
    renderTextBadge();
    renderReadiness();
  }

  function renderReadiness() {
    const list = $("#ready-list");
    if (!list) return;
    const visibleItems = ITEMS.filter((item) => item.visible);
    const badItems = visibleItems.filter((item) => !itemReady(item));
    const badPromos = PROMOS.filter((promo) => !promo.archived && !promo.translated);
    const badTexts = TEXTS.filter((text) => !textReady(text));
    const rows = [
      {
        warn: badItems.length > 0,
        text: badItems.length
          ? `Меню: ${badItems.length} поз. без перевода`
          : `Меню: ${visibleItems.length} позиций, переводы заполнены`
      },
      { warn: false, text: `Категории: ${CATEGORIES.length}, все на трёх языках` },
      {
        warn: badPromos.length > 0,
        text: badPromos.length
          ? `Акции: ${badPromos.length} без перевода`
          : `Акции: ${PROMOS.filter((promo) => !promo.archived).length} активных, все переведены`
      },
      {
        warn: badTexts.length > 0,
        text: badTexts.length
          ? `Тексты: ${badTexts.length} ключей без перевода`
          : `Тексты: ${TEXTS.length} ключей на трёх языках`
      },
      { warn: false, text: `Публикация: версия #${state.publishedId}` }
    ];
    list.innerHTML = rows.map((row) => (
      `<li class="${row.warn ? "is-warn" : ""}">${esc(row.text)}</li>`
    )).join("");
  }

  function renderOverview() {
    const list = $("#overview-actions");
    if (list) {
      list.innerHTML = JOURNAL.slice(0, 5).map((entry) => (
        `<li><span>${esc(entry.action)} · ${esc(entry.entity)}</span><time>${esc(entry.time)}</time></li>`
      )).join("");
    }
    renderReadiness();
  }

  function renderPublish() {
    const changes = $("#publish-changes");
    if (changes) {
      changes.innerHTML = state.changes.length
        ? state.changes.map((text) => `<li>${esc(text)}</li>`).join("")
        : '<li class="muted">Рабочие данные совпадают с сайтом — публиковать нечего.</li>';
    }
    const count = $("#changes-count");
    if (count) count.textContent = String(state.changes.length);

    const issues = translationIssues();
    const problems = $("#publish-problems");
    if (problems) {
      problems.hidden = issues.length === 0;
      problems.innerHTML = issues.length
        ? `<strong>Что мешает публикации</strong><ul>${issues.map((issue) => `<li>${esc(issue)}</li>`).join("")}</ul>`
        : "";
    }
    renderHistory();
  }

  function renderHistory() {
    const body = $("#history-body");
    if (!body) return;
    body.innerHTML = HISTORY.map((row) => {
      const current = row.current;
      return `
        <tr class="${current ? "is-selected" : ""}">
          <td>#${row.id}</td>
          <td>${esc(row.time)}</td>
          <td>${esc(row.kind)}</td>
          <td>${esc(row.note || "—")}</td>
          <td>${esc(row.author || "—")}</td>
          <td>${current
            ? '<span class="badge ok">сейчас на сайте</span>'
            : `<button class="btn ghost small" type="button" data-rollback="${row.id}">Вернуть версию</button>`}</td>
        </tr>`;
    }).join("");
  }

  function renderPromos() {
    const grid = $("#promo-grid");
    if (!grid) return;
    grid.innerHTML = PROMOS.map((promo) => {
      const status = promo.archived
        ? '<span class="badge">в архиве</span>'
        : promo.translated
          ? '<span class="badge ok">активна</span>'
          : '<span class="badge warn">нет перевода</span>';
      return `
        <article class="promo-card ${promo.archived ? "archived" : ""}" data-promo="${promo.id}">
          <div class="promo-top">
            <div><span class="promo-type">${esc(promo.type)}</span><h3>${esc(promo.title)}</h3></div>
            ${status}
          </div>
          <p>${esc(promo.desc)}</p>
          <div class="promo-meta">
            <span>${esc(promo.dates)}</span>
            <span>приоритет ${promo.priority}</span>
            ${promo.featured ? "<span>крупная</span>" : ""}
          </div>
          <div class="promo-actions">
            ${promo.translated ? '<span class="badge ok">RU / RO / EN</span>' : '<button class="btn ghost small" type="button" data-translate-promo>Перевести</button>'}
            <button class="btn ghost small" type="button" data-archive-promo>${promo.archived ? "Вернуть" : "В архив"}</button>
          </div>
          <details class="promo-edit">
            <summary>Изменить</summary>
            <div class="promo-form">
              <label>Название<input data-promo-title type="text" value="${esc(promo.title)}"></label>
              <label>Тип<select data-promo-type>
                ${["2+1", "Процент на категорию", "Фиксированная цена", "Подарок"].map((type) => (
                  `<option ${type === promo.type ? "selected" : ""}>${esc(type)}</option>`
                )).join("")}
              </select></label>
              <label>Сроки<input data-promo-dates type="text" value="${esc(promo.dates)}"></label>
              <label>Приоритет<input data-promo-priority type="number" min="0" value="${promo.priority}"></label>
              <label class="switch"><input data-promo-featured type="checkbox" ${promo.featured ? "checked" : ""}><span>Крупная</span></label>
              <button class="btn small" type="button" data-save-promo>Сохранить</button>
            </div>
          </details>
        </article>`;
    }).join("");
  }

  function renderMedia() {
    const grid = $("#media-grid");
    if (grid) {
      grid.innerHTML = PHOTOS.map((photo, index) => `
        <button class="media-tile ${index === state.selectedPhoto ? "active" : ""}" type="button" data-photo="${index}"
          style="--thumb:${photo.color};${photo.url ? `background-image:url('${esc(photo.url)}')` : ""}"
          aria-label="${esc(photo.name)}">
          <span>#${photo.id}</span>
        </button>`).join("");
    }
    renderCrop();
  }

  const CROP_LABELS = {
    square: { label: "Меню · 1:1", ratio: "1 / 1" },
    hero: { label: "Первый экран · 1:1", ratio: "1 / 1" },
    wide: { label: "Акции · 16:9", ratio: "16 / 9" }
  };

  function renderCrop() {
    const photo = PHOTOS[state.selectedPhoto] || PHOTOS[0];
    const crop = CROP_LABELS[state.crop.format] || CROP_LABELS.square;
    const stage = $("#crop-stage");
    const image = $("#crop-image");
    if (stage) stage.style.aspectRatio = crop.ratio;
    if (image) {
      image.style.backgroundColor = photo.color || "#d9a066";
      image.style.backgroundImage = photo.url ? `url('${photo.url}')` : "";
      image.style.transform = `scale(${state.crop.zoom}) rotate(${state.crop.rotate}deg)`;
    }
    const label = $("#crop-format");
    if (label) label.textContent = crop.label;
    const zoom = $("#crop-zoom");
    if (zoom) zoom.value = String(state.crop.zoom);
    $$("#crop-tabs button").forEach((button) => {
      const active = button.dataset.crop === state.crop.format;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
  }

  const pencilIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"></path><path d="m13 7 4 4"></path></svg>';
  const pencilButton = (key) => `<button type="button" class="pencil" data-text-key="${key}" aria-label="Изменить текст" title="Изменить текст">${pencilIcon}</button>`;

  function sitePageHtml(options) {
    const opts = options || {};
    const editable = Boolean(opts.editable);
    const limit = opts.limit || 99;
    const line = (id, markup) => editable
      ? `<div class="page-line">${markup}${pencilButton(id)}</div>`
      : `<div class="page-line page-line--static">${markup}</div>`;
    const visibleItems = currentItems().filter((item) => item.visible);
    const items = visibleItems.slice(0, limit);
    const dishes = items.map((item) => `
      <article class="page-dish">
        <span class="page-dish-thumb" style="--dish:${item.color || "#d9a066"};${item.photoUrl ? `background-image:url('${esc(item.photoUrl)}')` : ""}"><i></i></span>
        <span class="page-dish-body">
          <span class="page-dish-top">
            <span class="page-dish-name">${esc(itemName(item))}</span>
            <span class="page-dish-price">${item.price} <small>MDL</small></span>
          </span>
          <span class="page-dish-desc">${esc(item.texts.ru.desc || "")}</span>
        </span>
      </article>`).join("");
    const categories = CATEGORY_ORDER
      .filter((id) => visibleItems.some((item) => item.cat === id))
      .map((id) => `<span class="page-chip">${esc(categoryOf(id).ru)}</span>`)
      .join("");
    const promo = PROMOS.find((entry) => !entry.archived && entry.translated) || null;

    return `
      <div class="page-site">
        <header class="page-head">
          <span class="page-brand">
            <span class="page-brand-mark">S</span>
            <span class="page-brand-copy"><strong>САКУРА</strong><small>суши · роллы · пицца</small></span>
          </span>
          <nav class="page-nav" aria-hidden="true"><span>Меню</span><span>О нас</span><span>Доставка</span><span>Контакты</span></nav>
          <span class="page-phone">+373 79 903 033</span>
        </header>

        <section class="page-hero">
          <span class="page-hero-glow" aria-hidden="true"></span>
          <div class="page-hero-art" aria-hidden="true">
            <span class="page-plate"><i></i><i></i></span>
            <span class="page-art-tag">2+1</span>
          </div>
          <div class="page-hero-copy">
            <span class="page-kicker">Доставка по Бельцам · 45 минут</span>
            ${line("hero.title", `<h2>${esc(findText("hero.title").ru)}</h2>`)}
            ${line("hero.lede", `<p>${esc(findText("hero.lede").ru)}</p>`)}
            <div class="page-hero-actions">
              <button class="page-btn" type="button" data-demo-only="заказ с сайта">Заказать доставку</button>
              <button class="page-btn page-btn--ghost" type="button" data-demo-only="меню сайта">Смотреть меню</button>
            </div>
            <div class="page-stats">
              <span><b>★ 4.4</b><small>78 оценок</small></span>
              <span><b>45 мин</b><small>доставка</small></span>
              <span><b>10:00–21:30</b><small>ежедневно</small></span>
            </div>
          </div>
        </section>

        ${promo ? `
        <div class="page-promo">
          <span class="page-promo-tag">Акция</span>
          <strong>${esc(promo.title)}</strong>
          <span class="page-promo-desc">${esc(promo.desc)}</span>
          <b>${esc(promo.dates)}</b>
        </div>` : ""}

        <div class="page-chips">
          <span class="page-chips-label">Меню</span>
          ${categories}
        </div>

        <section class="page-menu">
          <div class="page-section-head">
            <div><span class="page-kicker">Бестселлеры</span><h3>Что заказать сегодня</h3></div>
            <span class="page-more">Всё меню →</span>
          </div>
          <div class="page-menu-grid">${dishes || '<p class="page-empty">Нет видимых позиций.</p>'}</div>
        </section>

        <section class="page-about">
          <div class="page-about-art" aria-hidden="true">
            <span class="page-about-mark">S</span>
            <span class="page-about-badge">с 2019</span>
          </div>
          <div class="page-about-copy">
            <span class="page-kicker">О нас</span>
            ${line("about.title", `<h3>${esc(findText("about.title").ru)}</h3>`)}
            ${line("about.text", `<p>${esc(findText("about.text").ru)}</p>`)}
            <div class="page-points"><span>Свои соусы</span><span>Свежая рыба</span><span>Пицца после заказа</span></div>
          </div>
        </section>

        <section class="page-contacts">
          <span class="page-kicker">Как нас найти</span>
          ${line("contacts.title", `<h3>${esc(findText("contacts.title").ru)}</h3>`)}
          ${line("contacts.note", `<p>${esc(findText("contacts.note").ru)}</p>`)}
          <div class="page-contact-grid">
            <div class="page-contact-card"><span>Телефон</span><strong>+373 79 903 033</strong><small>звонок или WhatsApp</small></div>
            <div class="page-contact-card"><span>Адрес</span><strong>ул. Пушкина, 8</strong><small>самовывоз</small></div>
            <div class="page-contact-card"><span>Часы</span><strong>10:00–21:30</strong><small>ежедневно</small></div>
          </div>
          <div class="page-socials"><span>Instagram</span><span>Facebook</span><span>TikTok</span></div>
        </section>

        <footer class="page-footer">
          <div class="page-foot-brand"><strong>САКУРА</strong><span>суши · роллы · пицца</span></div>
          ${line("footer.note", `<p>${esc(findText("footer.note").ru)}</p>`)}
          <span class="page-foot-copy">© 2026</span>
        </footer>
      </div>`;
  }

  function renderTextPage() {
    const page = $("#text-page");
    if (!page) return;
    page.innerHTML = sitePageHtml({ editable: true, limit: 4 });
  }

  function renderTextList() {
    const list = $("#text-list");
    if (!list) return;
    const query = ($("#content-search") && $("#content-search").value || "").trim().toLowerCase();
    const filtered = TEXTS.filter((text) => {
      if (!query) return true;
      const label = text.label.toLowerCase();
      const localized = (window.I18N ? window.I18N.translate(text.label, window.I18N.lang) : text.label).toLowerCase();
      return label.includes(query) || localized.includes(query) || text.id.includes(query);
    });
    list.innerHTML = filtered.map((text) => {
      const active = TEXTS[state.selectedText] === text;
      return `<li><button type="button" class="${active ? "active" : ""}" data-text="${text.id}">${esc(text.label)}<small>${textReady(text) ? "RU / RO / EN" : "!"}</small></button></li>`;
    }).join("") || '<li><p class="muted small">Ничего не найдено.</p></li>';
  }

  function renderTexts() {
    renderTextPage();
    renderTextList();
    fillTextEditor();
    const count = $("#text-count");
    if (count) count.textContent = String(TEXTS.length);
  }

  function fillTextEditor() {
    const text = TEXTS[state.selectedText];
    if (!text) return;
    $("#text-editor-title").textContent = text.label;
    $("#text-ru").value = text.ru;
    $("#text-ro").value = text.ro;
    $("#text-en").value = text.en;
    renderTextBadge();
  }

  function renderTextBadge() {
    const text = TEXTS[state.selectedText];
    const badge = $("#text-ready");
    if (!text || !badge) return;
    const ready = textReady(text);
    badge.className = `badge ${ready ? "ok" : "warn"}`;
    badge.textContent = ready ? "RU / RO / EN" : "нет перевода";
  }

  function renderOrders() {
    const body = $("#orders-body");
    if (!body) return;
    body.innerHTML = ORDERS.map((order) => {
      const items = order.items.map((item) => (
        `<div class="admin-order-item"><span>${item.qty} × ${esc(item.name)}</span><strong>${item.sum} лей</strong></div>`
      )).join("");
      return `
        <tr>
          <td>${esc(order.time)}</td>
          <td><strong>${esc(order.code)}</strong><br><span class="muted small">${esc(order.type)}</span></td>
          <td>${esc(order.name)}<br><span class="muted small">${esc(order.phone)}</span></td>
          <td>${esc(order.address)}</td>
          <td><details><summary>${order.items.length} поз. · ${order.total} лей</summary>${items}</details></td>
          <td>${order.total} лей</td>
          <td>${order.delivered ? '<span class="badge ok">отправлено</span>' : '<span class="badge warn">не доставлено</span>'}</td>
        </tr>`;
    }).join("");
    const status = $("#orders-status");
    if (status) {
      status.className = `badge ${state.ordersEnabled ? "ok" : "warn"}`;
      status.textContent = state.ordersEnabled ? "открыт" : "выключен";
    }
    const toggle = $("#orders-enabled");
    if (toggle) toggle.checked = state.ordersEnabled;
  }

  function renderJournal() {
    const body = $("#journal-body");
    if (!body) return;
    body.innerHTML = JOURNAL.map((entry) => `
      <tr>
        <td>${esc(entry.time)}</td>
        <td>${esc(entry.action)}</td>
        <td>${esc(entry.entity)}</td>
        <td>${esc(entry.author)}</td>
      </tr>`).join("");
  }

  function animateCounters() {
    if (countersDone) return;
    countersDone = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $$("[data-count]").forEach((node) => {
      const target = Number(node.dataset.count) || 0;
      if (reduce) {
        node.textContent = target.toLocaleString("ru-RU");
        return;
      }
      const start = performance.now();
      const duration = 900;
      const tick = (time) => {
        const progress = Math.min(1, (time - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = Math.round(target * eased).toLocaleString("ru-RU");
        if (progress < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    });
  }

  function renderAll() {
    renderCategoryOptions();
    renderMenu();
    renderPromos();
    renderMedia();
    renderTexts();
    renderOrders();
    renderJournal();
    renderOverview();
    renderPublish();
    renderHistory();
    updateStatus();
  }

  function afterChange(change, action, entity) {
    state.dirty = true;
    addChange(change);
    if (action) logAction(action, entity || change || "");
    const issues = translationIssues();
    if (state.mode === "immediate" && issues.length === 0) {
      publish("Автопубликация");
    } else {
      if (state.mode === "immediate") {
        toast(`Сохранено, но не опубликовано: ${issues[0]}`, true);
      } else {
        toast("Сохранено в черновик.");
      }
      renderAll();
      updateStatus();
    }
  }

  function publish(note) {
    const issues = translationIssues();
    if (issues.length) {
      toast(`Публикация невозможна: ${issues[0]}`, true);
      updateStatus();
      return false;
    }
    if (!state.dirty) {
      toast("Публиковать нечего: сайт совпадает с последней версией.");
      return false;
    }
    state.dirty = false;
    state.changes = [];
    HISTORY.forEach((row) => { row.current = false; });
    state.publishedId += 1;
    state.publishedAt = nowFull();
    HISTORY.unshift({
      id: state.publishedId,
      time: state.publishedAt,
      kind: "публикация",
      note: note || "Опубликовано вручную",
      author: "владелец",
      current: true
    });
    logAction("Публикация на сайт", `версия #${state.publishedId}`);
    toast("Опубликовано. Изменения уже на сайте.");
    renderAll();
    updateStatus();
    return true;
  }

  function setMode(mode) {
    state.mode = mode === "draft" ? "draft" : "immediate";
    updateStatus();
    renderPublish();
    renderOverview();
    toast(`Режим публикации: ${state.mode === "draft" ? "черновик" : "сразу на сайте"}.`);
    if (state.dirty && state.mode === "immediate" && translationIssues().length === 0) {
      toast("Правки опубликуются при следующем сохранении.");
    }
  }

  function setMobileMenu(open) {
    const trigger = $("#mobile-nav-trigger");
    const menu = $("#app-nav");
    if (!trigger || !menu) return;
    const isMobile = window.matchMedia("(max-width: 980px)").matches;
    const next = Boolean(open) && isMobile;
    document.body.classList.toggle("mobile-menu-open", next);
    trigger.setAttribute("aria-expanded", String(next));
    if (next) {
      const active = menu.querySelector("button.active") || menu.querySelector("button");
      if (active) window.setTimeout(() => active.focus({ preventScroll: true }), 30);
    } else if (isMobile && menu.contains(document.activeElement)) {
      trigger.focus({ preventScroll: true });
    }
  }

  function showTab(name) {
    const panel = $(`[data-panel="${name}"]`);
    if (!panel) return;
    $$("[data-panel]").forEach((entry) => {
      entry.hidden = entry !== panel;
    });
    $$("#app-nav button").forEach((button) => {
      button.classList.toggle("active", button.dataset.tab === name);
    });
    const mobileValue = $("#mobile-nav-value");
    if (mobileValue && TAB_LABELS[name]) mobileValue.textContent = TAB_LABELS[name];
    setMobileMenu(false);
    if (name === "menu") renderMenu();
    if (name === "publish") renderPublish();
    if (name === "promos") renderPromos();
    if (name === "media") renderMedia();
    if (name === "content") renderTexts();
    if (name === "orders") renderOrders();
    if (name === "journal") renderJournal();
    if (name === "overview") renderOverview();
    if (name === "settings") updateStatus();
  }

  function openPreview() {
    const modal = $("#preview-modal");
    if (!modal) return;
    $("#preview-site").innerHTML = previewHtml({ limit: 12 });
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const close = modal.querySelector("[data-close-preview]");
    if (close) close.focus();
  }

  function closePreview() {
    const modal = $("#preview-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function flashFields(ids) {
    ids.forEach((id) => {
      const field = document.getElementById(id);
      if (!field) return;
      field.classList.remove("is-filled");
      void field.offsetWidth;
      field.classList.add("is-filled");
      window.setTimeout(() => field.classList.remove("is-filled"), 800);
    });
  }

  function bindItemEditor() {
    $("#item-swatches")?.addEventListener("click", (event) => {
      const swatch = event.target.closest("[data-color]");
      if (!swatch) return;
      editorPhoto = swatch.dataset.color;
      renderSwatches();
    });
    $("#menu-body")?.addEventListener("click", (event) => {
      const row = event.target.closest("tr[data-id]");
      if (!row) return;
      state.selectedItem = ITEMS.findIndex((item) => item.id === Number(row.dataset.id));
      renderMenu();
    });
    $("#menu-body")?.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const row = event.target.closest("tr[data-id]");
      if (!row) return;
      event.preventDefault();
      state.selectedItem = ITEMS.findIndex((item) => item.id === Number(row.dataset.id));
      renderMenu();
    });
  }

  function bind() {
    $("#login-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const button = event.submitter || $("#login-form button");
      button.classList.add("is-busy");
      window.setTimeout(() => {
        button.classList.remove("is-busy");
        $("#login-panel").hidden = true;
        const app = $("#app");
        app.hidden = false;
        state.loggedIn = true;
        document.body.classList.add("cabinet-open");
        setMobileMenu(false);
        renderAll();
        animateCounters();
        toast("Вы вошли в демо-кабинет.");
        app.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 450);
    });

    $("#logout-btn")?.addEventListener("click", () => {
      setMobileMenu(false);
      $("#app").hidden = true;
      $("#login-panel").hidden = false;
      state.loggedIn = false;
      document.body.classList.remove("cabinet-open");
      toast("Вы вышли из кабинета.");
      $("#login-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.addEventListener("click", (event) => {
      if (document.body.classList.contains("mobile-menu-open")) {
        const insideMenu = event.target.closest("#app-nav") || event.target.closest(".app-nav-mobile");
        if (!insideMenu) {
          setMobileMenu(false);
          return;
        }
      }
      const demo = event.target.closest("[data-demo-only]");
      if (demo) {
        event.preventDefault();
        demoOnly(demo.dataset.demoOnly || "действие");
        return;
      }
      const tab = event.target.closest("[data-tab]");
      if (tab) {
        showTab(tab.dataset.tab);
        return;
      }
      const goto = event.target.closest("[data-goto]");
      if (goto) {
        showTab(goto.dataset.goto);
        const focusId = goto.dataset.focus;
        if (focusId) {
          window.setTimeout(() => {
            const field = document.getElementById(focusId);
            if (!field) return;
            field.focus({ preventScroll: true });
            field.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 80);
        }
        return;
      }
      const mode = event.target.closest("[data-mode]");
      if (mode) {
        setMode(mode.dataset.mode);
        return;
      }
      if (event.target.closest("[data-preview]")) {
        openPreview();
        return;
      }
      if (event.target.closest("[data-close-preview]")) {
        closePreview();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (document.body.classList.contains("mobile-menu-open")) {
        setMobileMenu(false);
        return;
      }
      if (!$("#text-modal").hidden) {
        closeTextModal();
      } else if (!$("#preview-modal").hidden) {
        closePreview();
      }
    });

    $("#mobile-nav-trigger")?.addEventListener("click", (event) => {
      event.stopPropagation();
      setMobileMenu(!document.body.classList.contains("mobile-menu-open"));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) setMobileMenu(false);
    });

    $("#category-filter")?.addEventListener("change", renderMenu);
    $("#menu-search")?.addEventListener("input", renderMenu);

    $("#save-item")?.addEventListener("click", () => {
      const draft = readEditorDraft();
      if (!draft) return;
      if (!draft.texts.ru.name.trim()) {
        toast("Сначала заполните русское название.", true);
        return;
      }
      const item = selectedItem();
      Object.assign(item, draft);
      item.color = editorPhoto;
      item.roDesc = draft.texts.ro.desc;
      item.enDesc = draft.texts.en.desc;
      state.changes.push(`Меню: сохранена «${itemName(item)}»`);
      state.dirty = true;
      logAction("Позиция сохранена", itemName(item));
      const issues = translationIssues();
      if (state.mode === "immediate" && issues.length === 0) {
        publish("Автопубликация");
      } else {
        toast(state.mode === "immediate"
          ? `Сохранено, но не опубликовано: ${issues[0]}`
          : "Сохранено в черновик.", state.mode === "immediate");
        renderAll();
        updateStatus();
      }
    });

    $("#translate-item")?.addEventListener("click", () => {
      toast(TRANSLATE_DEMO_NOTE);
    });

    $("#cancel-item")?.addEventListener("click", () => {
      fillItemEditor();
      toast("Изменения в карточке отменены.");
    });

    $("#add-item")?.addEventListener("click", () => {
      demoOnly("добавление новой позиции");
    });

    $("#promo-grid")?.addEventListener("click", (event) => {
      if (event.target.closest("[data-translate-promo]")) {
        toast(TRANSLATE_DEMO_NOTE);
        return;
      }
      if (event.target.closest("[data-archive-promo]")) {
        demoOnly("архив акции");
        return;
      }
      if (event.target.closest("[data-save-promo]")) {
        demoOnly("сохранение акции");
      }
    });

    $("#add-promo")?.addEventListener("click", () => {
      demoOnly("создание акции");
    });

    $("#upload-photo")?.addEventListener("click", () => demoOnly("загрузка фото"));
    $("#upload-zone")?.addEventListener("click", () => demoOnly("загрузка фото"));

    $("#media-grid")?.addEventListener("click", (event) => {
      const tile = event.target.closest("[data-photo]");
      if (!tile) return;
      state.selectedPhoto = Number(tile.dataset.photo);
      renderMedia();
    });

    $("#crop-tabs")?.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-crop]");
      if (!tab) return;
      state.crop.format = tab.dataset.crop;
      state.crop.zoom = 1;
      state.crop.rotate = 0;
      renderCrop();
    });

    $("#crop-zoom")?.addEventListener("input", (event) => {
      state.crop.zoom = Number(event.target.value) || 1;
      renderCrop();
    });

    $("#crop-rotate")?.addEventListener("click", () => {
      state.crop.rotate = (state.crop.rotate + 90) % 360;
      renderCrop();
    });

    $("#crop-save")?.addEventListener("click", () => {
      demoOnly("сохранение кадров");
    });

    $("#content-search")?.addEventListener("input", renderTextList);

    const openTextModal = () => {
      const modal = $("#text-modal");
      if (!modal) return;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const field = $("#text-ru");
      if (field) field.focus();
    };

    const closeTextModal = () => {
      const modal = $("#text-modal");
      if (!modal) return;
      modal.hidden = true;
      if ($("#preview-modal").hidden) document.body.style.overflow = "";
    };

    const selectText = (id) => {
      state.selectedText = TEXTS.findIndex((text) => text.id === id);
      if (state.selectedText < 0) state.selectedText = 0;
      renderTexts();
      openTextModal();
    };

    $("#text-page")?.addEventListener("click", (event) => {
      const pencil = event.target.closest("[data-text-key]");
      if (!pencil) return;
      selectText(pencil.dataset.textKey);
    });

    $("#text-list")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-text]");
      if (!button) return;
      selectText(button.dataset.text);
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-text]")) {
        event.preventDefault();
        closeTextModal();
      }
    });

    $("#save-text")?.addEventListener("click", () => {
      const text = TEXTS[state.selectedText];
      text.ru = $("#text-ru").value;
      text.ro = $("#text-ro").value;
      text.en = $("#text-en").value;
      afterChange(`Тексты: сохранён «${text.label}»`, "Тексты сохранены", text.label);
      closeTextModal();
    });

    $("#translate-text")?.addEventListener("click", () => {
      toast(TRANSLATE_DEMO_NOTE);
    });

    $("#save-contacts")?.addEventListener("click", () => {
      demoOnly("сохранение контактов");
    });

    $("#orders-enabled")?.addEventListener("change", (event) => {
      event.target.checked = state.ordersEnabled;
      demoOnly("включение и выключение приёма заказов");
    });

    $("#save-orders")?.addEventListener("click", () => {
      demoOnly("сохранение настроек приёма");
    });

    $("#change-password")?.addEventListener("click", () => {
      demoOnly("смена пароля");
    });

    $("#totp")?.addEventListener("change", (event) => {
      event.target.checked = false;
      demoOnly("дополнительная защита входа");
    });

    $("#backup-btn")?.addEventListener("click", () => {
      demoOnly("скачивание резервной копии");
    });

    $("#history-body")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-rollback]");
      if (!button) return;
      const targetId = Number(button.dataset.rollback);
      HISTORY.forEach((row) => { row.current = false; });
      state.publishedId += 1;
      state.publishedAt = nowFull();
      HISTORY.unshift({
        id: state.publishedId,
        time: state.publishedAt,
        kind: "возврат",
        note: `К версии #${targetId}`,
        author: "владелец",
        current: true
      });
      state.dirty = false;
      state.changes = [];
      logAction("Возврат версии", `к версии #${targetId}`);
      toast(`Возврат выполнен: сайт вернулся к версии #${targetId}.`);
      renderAll();
      updateStatus();
    });

    $$("#lang-tabs button").forEach((button) => {
      button.addEventListener("click", () => {
        const lang = button.dataset.lang;
        const translations = {
          ru: { label: "Оригинал", name: "Филадельфия с лососем", desc: "лосось, сливочный сыр, огурец", price: "115 MDL" },
          ro: { label: "ИИ-перевод · румынский", name: "Филадельфия с лососем", desc: "somon, brânză cremoasă, castravete", price: "115 MDL" },
          en: { label: "ИИ-перевод · английский", name: "Филадельфия с лососем", desc: "salmon, cream cheese, cucumber", price: "115 MDL" }
        };
        const data = translations[lang];
        $$("#lang-tabs button").forEach((tab) => {
          const active = tab === button;
          tab.classList.toggle("active", active);
          tab.setAttribute("aria-selected", String(active));
        });
        const sample = $("#translate-sample");
        sample.classList.remove("swap");
        void sample.offsetWidth;
        sample.classList.add("swap");
        $("#sample-label").textContent = data.label;
        $("#sample-name").textContent = data.name;
        $("#sample-desc").textContent = data.desc;
        $("#sample-price").textContent = data.price;
      });
    });
  }

  renderAll();
  bind();
})();
