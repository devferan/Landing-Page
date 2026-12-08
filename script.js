

const gallery = document.querySelector(".gallery-grid");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeButton = document.querySelector(".lightbox-close");
const themeToggle = document.querySelector(".theme-toggle");

if (!gallery || !lightbox || !lightboxImage || !closeButton || !themeToggle) {
  throw new Error("Required gallery or theme controls are missing from the page.");
}

function updateThemeToggle() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  themeToggle.textContent = `Switch to ${nextTheme} mode`;
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  document.documentElement.dataset.theme = currentTheme === "dark" ? "light" : "dark";
  updateThemeToggle();
});

updateThemeToggle();

gallery.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const galleryItem = event.target.closest(".gallery-item");
  if (!galleryItem || !gallery.contains(galleryItem)) {
    return;
  }

  const image = galleryItem.querySelector("img");
  if (!image) {
    throw new Error("A gallery item must contain an image.");
  }

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightbox.showModal();
});

closeButton.addEventListener("click", () => {
  lightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.open) {
    event.preventDefault();
    lightbox.close();
  }
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
