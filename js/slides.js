/* ==========================================================
   SLIDER (gallery photos, deities)
   Shows one ".slide" at a time. The arrows (or the left / right
   arrow keys) show the previous / next one.
   ========================================================== */
const slides = Array.from(document.querySelectorAll(".slide"));
let slideNumber = 0;

function showSlide(number) {
  slideNumber = (number + slides.length) % slides.length;     // after the last one, go back to the first
  slides.forEach(function (slide, i) {
    slide.hidden = i !== slideNumber;
  });
}

document.querySelector(".arrow-prev").addEventListener("click", function () {
  showSlide(slideNumber - 1);
});

document.querySelector(".arrow-next").addEventListener("click", function () {
  showSlide(slideNumber + 1);
});

window.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    showSlide(slideNumber - 1);
  } else if (event.key === "ArrowRight") {
    showSlide(slideNumber + 1);
  }
});
