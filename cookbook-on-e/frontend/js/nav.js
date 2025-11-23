// frontend/js/nav.js

const nav = document.querySelector(".nav");
const toggleBtn = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");

if (nav && toggleBtn && navLinks) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav--open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (evt) => {
    if (evt.target.closest("a")) {
      nav.classList.remove("nav--open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}
