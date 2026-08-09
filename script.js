const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

function closeMenu() {
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const open = !mobileMenu.classList.contains("open");
  mobileMenu.classList.toggle("open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});

mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));

const navLinks = document.querySelectorAll(".main-nav a");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -58%", threshold: 0 });

document.querySelectorAll("#photography, #characters").forEach((section) => navObserver.observe(section));

const photoItems = Array.from(document.querySelectorAll('.gallery-item[data-kind="photo"]'));
const characterItems = Array.from(document.querySelectorAll('.gallery-item[data-kind="character"]'));
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMeta = document.querySelector("#lightbox-meta");
const closeButton = document.querySelector(".lightbox-close");
const previousButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");
let activeItems = photoItems;
let activeIndex = 0;

function renderLightbox(index) {
  activeIndex = (index + activeItems.length) % activeItems.length;
  const item = activeItems[activeIndex];
  const image = item.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = item.dataset.title;
  lightboxMeta.textContent = item.dataset.meta;
}

function openLightbox(items, index) {
  activeItems = items;
  renderLightbox(index);
  lightbox.showModal();
}

photoItems.forEach((item, index) => item.addEventListener("click", () => openLightbox(photoItems, index)));
characterItems.forEach((item, index) => item.addEventListener("click", () => openLightbox(characterItems, index)));

document.querySelectorAll(".preview-item").forEach((item) => {
  item.addEventListener("click", () => openLightbox(photoItems, Number(item.dataset.index)));
});

document.querySelectorAll(".character-preview-item").forEach((item) => {
  item.addEventListener("click", () => openLightbox(characterItems, Number(item.dataset.index)));
});

closeButton.addEventListener("click", () => lightbox.close());
previousButton.addEventListener("click", () => renderLightbox(activeIndex - 1));
nextButton.addEventListener("click", () => renderLightbox(activeIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener("close", () => {
  lightboxImage.src = "";
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") renderLightbox(activeIndex - 1);
  if (event.key === "ArrowRight") renderLightbox(activeIndex + 1);
});
