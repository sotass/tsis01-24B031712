/*
 * Site behaviour: language switching, mobile menu, scroll reveal, contact form.
 * No dependencies. Text comes from window.I18N (js/i18n.js).
 */
(function () {
  "use strict";

  var CONFIG = {
    contactEmail: "", // set before release; the form opens a mailto: link to this address
    defaultLang: "en",
    storageKey: "lang"
  };

  var SUPPORTED = ["kk", "ru", "en"];
  var dict = window.I18N || {};
  var currentLang = CONFIG.defaultLang;

  /* ---------- language ---------- */

  function t(key) {
    var table = dict[currentLang] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    var fallback = dict[CONFIG.defaultLang] || {};
    return fallback[key] !== undefined ? fallback[key] : null;
  }

  function readStoredLang() {
    try { return localStorage.getItem(CONFIG.storageKey); } catch (e) { return null; }
  }

  function storeLang(lang) {
    try { localStorage.setItem(CONFIG.storageKey, lang); } catch (e) { /* storage blocked: ignore */ }
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = CONFIG.defaultLang;
    currentLang = lang;
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = t(nodes[i].getAttribute("data-i18n"));
      if (value !== null) nodes[i].textContent = value;
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var pairs = attrNodes[j].getAttribute("data-i18n-attr").split(";");
      for (var k = 0; k < pairs.length; k++) {
        var parts = pairs[k].split(":");
        if (parts.length !== 2) continue;
        var attrValue = t(parts[1].trim());
        if (attrValue !== null) attrNodes[j].setAttribute(parts[0].trim(), attrValue);
      }
    }

    var buttons = document.querySelectorAll("[data-lang]");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", String(buttons[b].getAttribute("data-lang") === lang));
    }

    clearFormErrors();
  }

  function initLang() {
    var stored = readStoredLang();
    applyLang(SUPPORTED.indexOf(stored) !== -1 ? stored : CONFIG.defaultLang);

    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang");
        applyLang(lang);
        storeLang(lang);
      });
    }
  }

  /* ---------- mobile menu ---------- */

  function initMenu() {
    var button = document.querySelector("[data-testid='menu']");
    var nav = document.getElementById("site-nav");
    if (!button || !nav) return;

    function setOpen(open) {
      button.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    }

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });
  }

  /* ---------- active section in navigation ---------- */

  function initActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll(".nav a[href^='#']");
    var map = {};
    for (var i = 0; i < links.length; i++) map[links[i].getAttribute("href").slice(1)] = links[i];

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        for (var id in map) map[id].removeAttribute("aria-current");
        var link = map[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    document.querySelectorAll("section[id]").forEach(function (s) { observer.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- contact form ---------- */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, key) {
    var box = document.getElementById(input.id + "-err");
    input.setAttribute("aria-invalid", key ? "true" : "false");
    if (box) box.textContent = key ? t(key) : "";
  }

  function clearFormErrors() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.querySelectorAll("input, textarea").forEach(function (el) {
      if (el.getAttribute("aria-invalid") === "true") {
        // re-validate so the message appears in the new language
        validateField(el);
      }
    });
    var status = document.getElementById("form-status");
    if (status) status.textContent = "";
  }

  function validateField(el) {
    var value = el.value.trim();
    var error = null;
    if (el.name === "name" && (value.length < 1 || value.length > 80)) error = "form.errName";
    if (el.name === "email" && (!EMAIL_RE.test(value) || value.length > 120)) error = "form.errEmail";
    if (el.name === "message" && (value.length < 10 || value.length > 1000)) error = "form.errMessage";
    setError(el, error);
    return !error;
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fields = [form.elements.name, form.elements.email, form.elements.message];
      var firstInvalid = null;
      fields.forEach(function (el) {
        if (!validateField(el) && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var body = form.elements.message.value.trim() +
        "\n\n— " + form.elements.name.value.trim() + " <" + form.elements.email.value.trim() + ">";
      var href = "mailto:" + encodeURIComponent(CONFIG.contactEmail) +
        "?subject=" + encodeURIComponent(t("form.subject")) +
        "&body=" + encodeURIComponent(body);

      status.textContent = t("form.ok");
      window.location.href = href;
    });

    fields(form).forEach(function (el) {
      el.addEventListener("blur", function () {
        if (el.value.trim() !== "" || el.getAttribute("aria-invalid") === "true") validateField(el);
      });
    });
  }

  function fields(form) {
    return [form.elements.name, form.elements.email, form.elements.message];
  }

  /* ---------- start ---------- */

  initLang();
  initMenu();
  initActiveNav();
  initReveal();
  initForm();
})();
