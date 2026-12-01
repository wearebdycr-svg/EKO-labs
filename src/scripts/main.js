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
      var websiteInput = document.getElementById("contact-website");
      var payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        projectType: typeSelect.value,
        budget: budgetSelect.value,
        company: companyInput ? companyInput.value.trim() : "",
        message: messageInput.value.trim(),
        website: websiteInput ? websiteInput.value.trim() : "",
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

  function initFaqAccordion() {
    var faqItems = document.querySelectorAll("#faq .faq-item");
    if (faqItems.length === 0) return;

    faqItems.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        faqItems.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      });
    });
  }

  function initCursorParticles() {
    var hero = document.getElementById("hero");
    var canvas = document.getElementById("cursor-particles");
    if (!hero || !canvas || !canvas.getContext) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0;
    var height = 0;
    var dots = [];
    var spacing = 28;
    var pointer = { x: 0, y: 0, inside: false };
    var center = { x: 0, y: 0 };
    var time = 0;

    function buildDots() {
      dots = [];
      var cols = Math.ceil(width / spacing) + 2;
      var rows = Math.ceil(height / spacing) + 2;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var jx = (Math.random() - 0.5) * spacing * 0.65;
          var jy = (Math.random() - 0.5) * spacing * 0.65;
          dots.push({
            x: c * spacing + jx,
            y: r * spacing + jy,
            phase: Math.random() * Math.PI * 2,
            len: 3.5 + Math.random() * 3.5,
            thick: 1.6 + Math.random() * 0.8,
          });
        }
      }
    }

    function resize() {
      var rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pointer.inside) {
        pointer.x = width * 0.34;
        pointer.y = height * 0.5;
        center.x = pointer.x;
        center.y = pointer.y;
      }
      buildDots();
    }

    function colorForAngle(angle) {
      var norm = (Math.cos(angle) + 1) * 0.5;
      if (norm < 0.35) {
        return "#EE6CD4";
      } else if (norm < 0.6) {
        return "#A189FF";
      } else if (norm < 0.82) {
        return "#4568FF";
      }
      return "#84D8FF";
    }

    function render() {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      var targetX = pointer.inside ? pointer.x : width * 0.34;
      var targetY = pointer.inside ? pointer.y : height * 0.5;
      center.x += (targetX - center.x) * 0.09;
      center.y += (targetY - center.y) * 0.09;

      var innerClear = 70;
      var peakRadius = 175;
      var outerFade = 340;

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var dx = d.x - center.x;
        var dy = d.y - center.y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < innerClear || dist > outerFade) continue;

        var alpha = 0;
        if (dist < peakRadius) {
          alpha = (dist - innerClear) / (peakRadius - innerClear);
        } else {
          alpha = 1 - (dist - peakRadius) / (outerFade - peakRadius);
        }

        alpha = Math.max(0, Math.min(1, alpha));
        var wave = 0.72 + 0.28 * Math.sin(time + d.phase - dist * 0.02);
        var finalAlpha = alpha * alpha * 0.78 * wave;
        if (finalAlpha < 0.02) continue;

        var angle = Math.atan2(dy, dx);
        var push = (1 - dist / outerFade) * 10 * Math.sin(time + d.phase);
        var px = d.x + Math.cos(angle) * push;
        var py = d.y + Math.sin(angle) * push;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(angle);
        ctx.globalAlpha = finalAlpha;
        ctx.fillStyle = colorForAngle(angle);
        var halfLen = (d.len * (0.65 + alpha * 0.55)) * 0.5;
        ctx.beginPath();
        ctx.roundRect(-halfLen, -d.thick * 0.5, halfLen * 2, d.thick, d.thick * 0.5);
        ctx.fill();
        ctx.restore();
      }

      window.requestAnimationFrame(render);
    }

    resize();
    window.addEventListener("resize", resize);

    hero.addEventListener(
      "pointermove",
      function (event) {
        if (event.pointerType && event.pointerType !== "mouse") return;
        var rect = hero.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        pointer.inside = true;
      },
      { passive: true }
    );

    hero.addEventListener("pointerleave", function () {
      pointer.inside = false;
    });

    window.requestAnimationFrame(render);
  }

  function init() {
    initMobileMenu();
    initHeroVisualResilience();
    initBentoGridCtas();
    initContactForm();
    initFooterCta();
    initFaqAccordion();
    initCursorParticles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
