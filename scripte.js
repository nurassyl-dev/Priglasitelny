"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initScrollButtons();
  initPetals();
  initScrollIndicator();
  initCountdown();
  initRsvp();
  initScrollReveal();
});

function initScrollButtons() {
  const openInvite = document.getElementById("open-invite");
  const ctaRsvp = document.getElementById("cta-rsvp");

  if (openInvite) {
    openInvite.addEventListener("click", () => {
      const target = document.getElementById("love-story");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (ctaRsvp) {
    ctaRsvp.addEventListener("click", () => {
      const target = document.getElementById("rsvp");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }
}

function initPetals() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (mediaQuery.matches) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let dpr = window.devicePixelRatio || 1;
  const petals = [];
  let animationFrame = 0;

  const palette = [
    "rgba(242, 200, 210, 0.85)",
    "rgba(236, 182, 198, 0.75)",
    "rgba(248, 217, 224, 0.8)",
    "rgba(229, 170, 188, 0.7)",
  ];

  const createPetal = (randomY) => {
    const size = 6 + Math.random() * 10;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -Math.random() * height,
      size,
      speed: 0.6 + Math.random() * 1.6,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      sway: 12 + Math.random() * 26,
      swaySpeed: 0.0015 + Math.random() * 0.0035,
      swayOffset: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      opacity: 0.6 + Math.random() * 0.4,
    };
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(60, Math.max(24, Math.floor(width / 18)));
    petals.length = 0;
    for (let i = 0; i < count; i += 1) {
      petals.push(createPetal(true));
    }
  };

  const drawPetal = (petal, time) => {
    const swayX = Math.sin(time * petal.swaySpeed + petal.swayOffset) * petal.sway;
    const x = petal.x + swayX;
    const y = petal.y;

    context.save();
    context.translate(x, y);
    context.rotate(petal.rotation);
    context.globalAlpha = petal.opacity;
    context.fillStyle = petal.color;

    const r = petal.size;
    context.beginPath();
    context.moveTo(0, -r);
    context.bezierCurveTo(r * 0.9, -r * 0.4, r * 0.7, r * 0.6, 0, r);
    context.bezierCurveTo(-r * 0.7, r * 0.6, -r * 0.9, -r * 0.4, 0, -r);
    context.fill();

    context.restore();
  };

  const update = (time) => {
    context.clearRect(0, 0, width, height);

    petals.forEach((petal) => {
      drawPetal(petal, time);
      petal.y += petal.speed;
      petal.rotation += petal.rotationSpeed;

      if (petal.y - petal.size > height) {
        petal.x = Math.random() * width;
        petal.y = -petal.size * (1 + Math.random() * 2);
      }
    });

    animationFrame = window.requestAnimationFrame(update);
  };

  resize();
  window.addEventListener("resize", resize);
  animationFrame = window.requestAnimationFrame(update);

  mediaQuery.addEventListener("change", (event) => {
    if (event.matches) {
      window.cancelAnimationFrame(animationFrame);
      context.clearRect(0, 0, width, height);
    } else {
      resize();
      animationFrame = window.requestAnimationFrame(update);
    }
  });
}

function initCountdown() {
  const targetDate = new Date("2026-04-29T16:00:00");
  const fields = {
    days: document.querySelector("[data-countdown='days']"),
    hours: document.querySelector("[data-countdown='hours']"),
    minutes: document.querySelector("[data-countdown='minutes']"),
    seconds: document.querySelector("[data-countdown='seconds']"),
  };

  if (!fields.days || !fields.hours || !fields.minutes || !fields.seconds) return;

  const update = () => {
    const now = new Date();
    const diff = Math.max(0, targetDate.getTime() - now.getTime());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    fields.days.textContent = String(days).padStart(2, "0");
    fields.hours.textContent = String(hours).padStart(2, "0");
    fields.minutes.textContent = String(minutes).padStart(2, "0");
    fields.seconds.textContent = String(seconds).padStart(2, "0");
  };

  update();
  window.setInterval(update, 1000);
}

function initRsvp() {
  const form = document.getElementById("rsvp-form");
  const nameInput = document.getElementById("rsvp-name");
  const guestsWrap = document.getElementById("guests-wrap");
  const guestsSelect = document.getElementById("rsvp-guests");
  const choiceButtons = Array.from(document.querySelectorAll(".rsvp-choice"));
  const attendingYes = "Да, с радостью!";

  if (!form || !nameInput || !guestsWrap || !guestsSelect || choiceButtons.length === 0) return;

  let attending = "";

  const setAttending = (value) => {
    attending = value;

    choiceButtons.forEach((button) => {
      const isActive = button.dataset.attending === attending;
      button.classList.toggle("border-gold", isActive);
      button.classList.toggle("bg-gold", isActive);
      button.classList.toggle("text-primary-foreground", isActive);
      button.classList.toggle("border-border", !isActive);
      button.classList.toggle("bg-background", !isActive);
      button.classList.toggle("text-foreground", !isActive);
    });

    if (attending === attendingYes) {
      guestsWrap.classList.remove("hidden");
    } else {
      guestsWrap.classList.add("hidden");
      guestsSelect.value = "1";
    }
  };

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setAttending(button.dataset.attending || "");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!nameInput.value.trim() || !attending) {
      showToast("Пожалуйста, заполните все поля", "error");
      return;
    }

    showToast("Спасибо, мы ждем вас с радостью!", "success");
    form.reset();
    setAttending("");
  });
}

function initScrollReveal() {
  const sections = Array.from(document.querySelectorAll("section"));
  if (sections.length === 0) return;

  sections.forEach((section) => section.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollIndicator() {
  const heart = document.getElementById("scroll-heart");
  const track = document.querySelector(".scroll-track");
  if (!heart || !track) return;

  const update = () => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const trackHeight = track.clientHeight;
    const heartSize = heart.offsetHeight || 22;
    const min = heartSize * 0.5;
    const max = trackHeight - heartSize * 0.5;
    const position = min + (max - min) * progress;

    heart.style.top = `${position}px`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

let toastTimer = null;
function showToast(message, type) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  if (!toast || !toastText) return;

  toastText.textContent = message;

  toast.classList.remove("bg-foreground", "bg-destructive", "text-primary-foreground", "text-destructive-foreground");
  if (type === "error") {
    toast.classList.add("bg-destructive", "text-destructive-foreground");
  } else {
    toast.classList.add("bg-foreground", "text-primary-foreground");
  }

  toast.classList.remove("opacity-0", "pointer-events-none");
  toast.classList.add("opacity-100", "pointer-events-auto");

  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("opacity-100", "pointer-events-auto");
    toast.classList.add("opacity-0", "pointer-events-none");
  }, 3000);
}
