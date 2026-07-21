const header = document.querySelector(".site-header");
const cursorGlow = document.querySelector(".cursor-glow");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");
const filters = document.querySelectorAll(".filter");
const workCards = document.querySelectorAll(".work-card");
const dialog = document.querySelector(".project-dialog");
const dialogClose = document.querySelector(".dialog-close");
const dialogTitle = document.querySelector("#dialog-title");
const dialogType = document.querySelector("#dialog-type");
const dialogText = document.querySelector("#dialog-text");
const dialogId = document.querySelector("#dialog-id");

document.documentElement.classList.add("motion-ready");
document.querySelectorAll(".hero .reveal").forEach((element) => element.classList.add("visible"));

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 18);
}, { passive: true });

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
    cursorGlow.style.opacity = "1";
  });
  document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

function closeMenu() {
  menuToggle.classList.remove("is-open");
  mobileMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-hidden", "true");
}

menuToggle.addEventListener("click", () => {
  const opened = menuToggle.classList.toggle("is-open");
  mobileMenu.classList.toggle("is-open", opened);
  menuToggle.setAttribute("aria-expanded", String(opened));
  mobileMenu.setAttribute("aria-hidden", String(!opened));
});

mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const requested = filter.dataset.filter;
    filters.forEach((item) => item.classList.toggle("active", item === filter));
    workCards.forEach((card) => {
      const show = requested === "all" || card.dataset.category === requested;
      card.classList.toggle("hidden", !show);
    });
  });
});

document.querySelectorAll(".card-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".work-card");
    dialogId.textContent = card.dataset.id;
    dialogType.textContent = card.dataset.type;
    dialogTitle.textContent = card.dataset.title;
    dialogText.textContent = card.dataset.text;
    dialog.showModal();
  });
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const box = dialog.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  if (outside) dialog.close();
});

const visibilityObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      visibilityObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });

document.querySelectorAll(".reveal, .reveal-card").forEach((element) => visibilityObserver.observe(element));

const canvas = document.querySelector("#space-canvas");
const context = canvas.getContext("2d");
let stars = [];
let width = 0;
let height = 0;
let devicePixelRatio = 1;

function createStars() {
  const count = Math.min(190, Math.round((width * height) / 10500));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.15 + 0.16,
    alpha: Math.random() * 0.6 + 0.14,
    speed: Math.random() * 0.012 + 0.003,
    phase: Math.random() * Math.PI * 2
  }));
}

function resizeCanvas() {
  devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  createStars();
}

function drawStars(time) {
  context.clearRect(0, 0, width, height);
  stars.forEach((star) => {
    const flicker = Math.sin(time * star.speed + star.phase) * 0.22;
    context.beginPath();
    context.fillStyle = "rgba(203, 213, 255, " + Math.max(.06, star.alpha + flicker) + ")";
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  window.requestAnimationFrame(drawStars);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas, { passive: true });
window.requestAnimationFrame(drawStars);
