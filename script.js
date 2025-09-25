const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const mobileMenu = document.querySelector(".mobile-menu");
const iconOpen = document.getElementById("icon-open");
const iconClose = document.getElementById("icon-close");
const contentSlides = document.querySelector(".content-slides");
const availableSection = document.querySelector(".available-section");

let index = 0;

const showSlide = (i) => {
  if (i < 0) {
    index = images.length - 1;
  } else if (i >= images.length) {
    index = 0;
  } else {
    index = i;
  }

  slides.style.transform = `translateX(${-index * 100}%)`;
  contentSlides.style.transform = `translateX(${-index * 100}%)`;
};

prevBtn.addEventListener("click", () => {
  showSlide(index - 1);
});

nextBtn.addEventListener("click", () => {
  showSlide(index + 1);
});

iconOpen.addEventListener("click", () => {
  mobileMenu.classList.remove("hidden");
});
iconClose.addEventListener("click", () => {
  mobileMenu.classList.add("hidden");
});
