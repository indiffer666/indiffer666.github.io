const header = document.querySelector(".site-header");
const cursorGlow = document.querySelector(".cursor-glow");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");
const navLinks = document.querySelectorAll(".desktop-nav a");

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

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-38% 0px -55%", threshold: 0 });

document.querySelectorAll("main > section[id]").forEach((section) => sectionObserver.observe(section));

const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const galleryDialog = document.querySelector(".gallery-dialog");
const dialogClose = galleryDialog.querySelector(".dialog-close");
const dialogImage = document.querySelector("#gallery-dialog-image");
const dialogTitle = document.querySelector("#gallery-dialog-title");
const dialogMeta = document.querySelector("#gallery-dialog-meta");
const previousButton = galleryDialog.querySelector(".gallery-prev");
const nextButton = galleryDialog.querySelector(".gallery-next");
let currentItem = 0;

function renderGalleryItem(index) {
  currentItem = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentItem];
  dialogImage.src = item.dataset.src;
  dialogImage.alt = item.querySelector("img").alt;
  dialogTitle.textContent = item.dataset.title;
  dialogMeta.textContent = item.dataset.meta;
}

function openGallery(index) {
  renderGalleryItem(index);
  galleryDialog.showModal();
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => openGallery(index));
});

dialogClose.addEventListener("click", () => galleryDialog.close());
previousButton.addEventListener("click", () => renderGalleryItem(currentItem - 1));
nextButton.addEventListener("click", () => renderGalleryItem(currentItem + 1));

galleryDialog.addEventListener("click", (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});

galleryDialog.addEventListener("close", () => {
  dialogImage.src = "";
});

document.addEventListener("keydown", (event) => {
  if (!galleryDialog.open) return;
  if (event.key === "ArrowLeft") renderGalleryItem(currentItem - 1);
  if (event.key === "ArrowRight") renderGalleryItem(currentItem + 1);
});

const visibilityObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      visibilityObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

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
    context.fillStyle = "rgba(203, 213, 255, " + Math.max(0.06, star.alpha + flicker) + ")";
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  window.requestAnimationFrame(drawStars);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas, { passive: true });
window.requestAnimationFrame(drawStars);
