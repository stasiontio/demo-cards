/* Lead form on index.html.
   Sends requests to a Google Apps Script Web App, which appends the row to a
   Google Sheet and sends a Telegram notification. */
(() => {
  "use strict";

  // Paste the Web App URL here after deploying the Apps Script (ends with /exec).
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbw6oqTypXhuGwX2_kZMdGqvUXCa9pLvidOml71_BZC-HKUeE3mnXC1-vhgd6_cL0XFB/exec";

  const form = document.querySelector("[data-lead-form]");
  if (!form) return;

  const submitBtn = form.querySelector("[data-lead-submit]");
  const successBox = document.querySelector("[data-lead-success]");
  const errorBox = document.querySelector("[data-lead-error]");
  const defaultBtnText = submitBtn ? submitBtn.textContent : "";
  const SENDING_TEXT = "Отправляю…";
  const ERROR_TEXT = "Не получилось отправить. Напишите на stasiontio@gmail.com или в Instagram @stasiontio.";
  const NOT_CONFIGURED_TEXT = "Форма ещё не подключена. Напишите на stasiontio@gmail.com или в Instagram @stasiontio.";

  function showError(message) {
    if (!errorBox) return;
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  function hideError() {
    if (errorBox) errorBox.hidden = true;
  }

  function setSending(sending) {
    if (!submitBtn) return;
    submitBtn.disabled = sending;
    submitBtn.textContent = sending ? SENDING_TEXT : defaultBtnText;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideError();
    if (successBox) successBox.hidden = true;

    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot: bots fill the hidden field, people never see it.
    if (String(data.website || "").trim()) {
      form.hidden = true;
      if (successBox) successBox.hidden = false;
      return;
    }

    if (!ENDPOINT) {
      showError(NOT_CONFIGURED_TEXT);
      return;
    }

    const payload = {
      name: String(data.name || "").trim(),
      contact: String(data.contact || "").trim(),
      business: String(data.business || "").trim(),
      social: String(data.social || "").trim(),
      page: "Главная"
    };

    setSending(true);
    try {
      await fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      form.reset();
      form.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        successBox.focus();
      }
    } catch (error) {
      showError(ERROR_TEXT);
    } finally {
      setSending(false);
    }
  });
})();
