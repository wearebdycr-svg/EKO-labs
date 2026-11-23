(function () {
  "use strict";

  function initMobileMenu() {
    var navToggle = document.getElementById("nav-toggle");
    var navMenu = document.getElementById("nav-menu");
    if (!navToggle || !navMenu) return;

    function setMenuState(isOpen) {
      navMenu.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
    }

    navToggle.addEventListener("click", function () {
      var isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isCurrentlyOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuState(false);
        navToggle.focus();
      }
    });

    var menuLinks = navMenu.querySelectorAll('a[href^="#"]');
    menuLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navToggle.getAttribute("aria-expanded") === "true") {
          setMenuState(false);
        }
      });
    });

    var desktopMq = window.matchMedia("(min-width: 1024px)");
    function handleViewportChange(event) {
      if (event.matches && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
      }
    }
    if (typeof desktopMq.addEventListener === "function") {
      desktopMq.addEventListener("change", handleViewportChange);
    }
  }

  function initHeroVisualResilience() {
    var heroVisual = document.querySelector(".hero-visual");
    var heroImg = document.getElementById("hero-3d-img");
    if (!heroVisual || !heroImg) return;

    var fallbackTimer = null;

    function activateFallback() {
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      heroVisual.classList.add("hero-visual--fallback");
      heroImg.setAttribute("aria-hidden", "true");
    }

    if (heroImg.complete) {
      if (heroImg.naturalWidth === 0) {
        activateFallback();
      }
      return;
    }

    heroImg.addEventListener("error", activateFallback);

    heroImg.addEventListener("load", function () {
      if (heroImg.naturalWidth > 0) {
        if (fallbackTimer !== null) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        heroVisual.classList.remove("hero-visual--fallback");
        heroImg.removeAttribute("aria-hidden");
      }
    });

    fallbackTimer = setTimeout(function () {
      if (!heroImg.complete || heroImg.naturalWidth === 0) {
        activateFallback();
      }
    }, 3000);
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var typeSelect = document.getElementById("contact-type");
    var budgetSelect = document.getElementById("contact-budget");
    var companyInput = document.getElementById("contact-company");
    var messageInput = document.getElementById("contact-message");
    var messageLimitEl = document.getElementById("contact-message-limit");
    var submitBtn = document.getElementById("contact-submit");
    var statusEl = document.getElementById("form-status");

    if (
      !form ||
      !nameInput ||
      !emailInput ||
      !typeSelect ||
      !budgetSelect ||
      !messageInput ||
      !submitBtn ||
      !statusEl
    ) {
      return;
    }

    var DEFAULT_SUBMIT_TEXT = "Enviar mensaje →";
    var SENDING_SUBMIT_TEXT = "Enviando solicitud...";
    var MAX_MESSAGE_LENGTH = 1000;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var isSubmitting = false;

    var requiredFields = [
      {
        el: nameInput,
        errorEl: document.getElementById("error-contact-name"),
        validate: function (el) {
          if (el.value.trim().length === 0) return "Este campo es obligatorio.";
          return "";
        },
      },
      {
        el: emailInput,
        errorEl: document.getElementById("error-contact-email"),
        validate: function (el) {
          var val = el.value.trim();
          if (val.length === 0) return "Este campo es obligatorio.";
          if (!el.checkValidity() || !emailPattern.test(val)) {
            return "Ingresa un correo electrónico válido.";
          }
          return "";
        },
      },
      {
        el: typeSelect,
        errorEl: document.getElementById("error-contact-type"),
        validate: function (el) {
          if (el.value.trim().length === 0) return "Este campo es obligatorio.";
          return "";
        },
      },
      {
        el: budgetSelect,
        errorEl: document.getElementById("error-contact-budget"),
        validate: function (el) {
          if (el.value.trim().length === 0) return "Este campo es obligatorio.";
          return "";
        },
      },
      {
        el: messageInput,
        errorEl: document.getElementById("error-contact-message"),
        validate: function (el) {
          if (el.value.trim().length === 0) return "Este campo es obligatorio.";
          return "";
        },
      },
    ];

    function setFieldError(field, message) {
      if (message) {
        field.el.setAttribute("aria-invalid", "true");
        if (field.errorEl) {
          field.errorEl.textContent = message;
          field.el.setAttribute("aria-describedby", field.errorEl.id);
        }
      } else {
        field.el.removeAttribute("aria-invalid");
        field.el.removeAttribute("aria-describedby");
        if (field.errorEl) {
          field.errorEl.textContent = "";
        }
      }
    }

    function updateMessageLimit() {
      if (!messageLimitEl) return;
      if (messageInput.value.length >= MAX_MESSAGE_LENGTH) {
        messageLimitEl.textContent =
          "Has alcanzado el límite máximo de 1000 caracteres.";
        messageLimitEl.className = "form-hint form-hint--limit";
      } else {
        messageLimitEl.textContent = "";
        messageLimitEl.className = "form-hint";
      }
    }

    messageInput.addEventListener("input", updateMessageLimit);

    requiredFields.forEach(function (field) {
      var eventName = field.el.tagName === "SELECT" ? "change" : "input";
      field.el.addEventListener(eventName, function () {
        if (field.el.getAttribute("aria-invalid") === "true") {
          var errorMsg = field.validate(field.el);
          if (!errorMsg) {
            setFieldError(field, "");
          }
        }
      });
    });

    function resolveSafeEndpoint(rawEndpoint) {
      var candidate = (rawEndpoint || "").trim();
      if (!candidate) return "/api/contact";
      var isRootRelative =
        candidate.charAt(0) === "/" && candidate.charAt(1) !== "/";
      var isHttpUrl = /^https?:\/\//i.test(candidate);
      if (!isRootRelative && !isHttpUrl) {
        return "/api/contact";
      }
      try {
        var parsed = new URL(candidate, window.location.origin);
        if (parsed.origin !== window.location.origin) {
          return "/api/contact";
        }
        return parsed.pathname + parsed.search;
      } catch (e) {
        return "/api/contact";
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (isSubmitting) return;

      statusEl.textContent = "";
      statusEl.className = "form-status";

      var firstInvalidEl = null;
      requiredFields.forEach(function (field) {
        var errorMsg = field.validate(field.el);
        setFieldError(field, errorMsg);
        if (errorMsg && !firstInvalidEl) {
          firstInvalidEl = field.el;
        }
      });

      if (firstInvalidEl) {
        firstInvalidEl.focus();
        return;
      }

      var endpoint = resolveSafeEndpoint(form.getAttribute("data-endpoint"));
      var payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        projectType: typeSelect.value,
        budget: budgetSelect.value,
        company: companyInput ? companyInput.value.trim() : "",
        message: messageInput.value.trim(),
      };

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = SENDING_SUBMIT_TEXT;

      var controller =
        typeof AbortController === "function" ? new AbortController() : null;
      var timeoutId = controller
        ? setTimeout(function () {
            controller.abort();
          }, 15000)
        : null;

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined,
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }
          requiredFields.forEach(function (field) {
            setFieldError(field, "");
          });
          form.reset();
          updateMessageLimit();
          statusEl.className = "form-status form-status--success";
          statusEl.textContent =
            "¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas.";
        })
        .catch(function () {
          statusEl.className = "form-status form-status--error";
          statusEl.textContent =
            "No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente.";
        })
        .finally(function () {
          if (timeoutId !== null) {
            clearTimeout(timeoutId);
          }
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = DEFAULT_SUBMIT_TEXT;
        });
    });
  }

  function initBentoGridCtas() {
    var contactSection = document.getElementById("contacto");
    var projectSelect = document.getElementById("contact-type");
    var ctaButtons = document.querySelectorAll(".bento-card__cta[data-project]");
    if (!contactSection || !projectSelect || ctaButtons.length === 0) return;

    var reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    ctaButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var projectValue = button.getAttribute("data-project");
        if (projectValue) {
          var hasOption = Array.prototype.some.call(
            projectSelect.options,
            function (option) {
              return option.value === projectValue;
            }
          );
          if (hasOption) {
            projectSelect.value = projectValue;
            projectSelect.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }

        contactSection.scrollIntoView({
          behavior: reduceMotionMq.matches ? "auto" : "smooth",
          block: "start",
        });
        projectSelect.focus({ preventScroll: true });
      });
    });
  }

  function initFooterCta() {
    var footerCta = document.querySelector('.footer-cta[href="#contacto"]');
    var contactSection = document.getElementById("contacto");
    var nameInput = document.getElementById("contact-name");
    if (!footerCta || !contactSection || !nameInput) return;

    var reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    footerCta.addEventListener("click", function (event) {
      event.preventDefault();
      contactSection.scrollIntoView({
        behavior: reduceMotionMq.matches ? "auto" : "smooth",
        block: "start",
      });
      nameInput.focus({ preventScroll: true });
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", "#contacto");
      }
    });
  }

  function init() {
    initMobileMenu();
    initHeroVisualResilience();
    initBentoGridCtas();
    initContactForm();
    initFooterCta();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
