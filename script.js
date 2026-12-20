const slides = document.querySelectorAll(".slide");
const counter = document.getElementById("counter");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  counter.textContent = `${currentSlide + 1} / ${slides.length}`;
  prev.disabled = currentSlide === 0;
  next.disabled = currentSlide === slides.length - 1;
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}

prev.addEventListener("click", () => changeSlide(-1));
next.addEventListener("click", () => changeSlide(1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === " ") changeSlide(1);
  if (event.key === "ArrowLeft") changeSlide(-1);
});

showSlide(0);
