/* ==========================================================
   REVIEWS - shows one review at a time.
   Scrolling (mouse wheel, trackpad, swipe, arrow keys) or clicking a dot
   replaces the current review with the next one. The fade + slide itself
   is in css/style.css (.review-stage).
   ========================================================== */
const stage = document.querySelector(".review-stage");
const reviews = Array.from(stage.querySelectorAll(".review"));

const PAUSE = 900;          // ms to wait after a swap before the next one is allowed
let current = 0;
let lastSwap = 0;
let lastWheel = 0;

/* Show review number i (0 = the first) */
function show(i) {
  if (i < 0 || i >= reviews.length || i === current) {
    return;
  }
  current = i;
  lastSwap = Date.now();
  update();
}

function update() {
  reviews.forEach(function (review, i) {
    review.classList.toggle("active", i === current);   // the one on screen
    review.classList.toggle("before", i < current);     // the ones already scrolled past
  });
  dots.forEach(function (dot, i) {
    dot.classList.toggle("on", i === current);
  });
  reviews[current].scrollTop = 0;
}

/* Mouse wheel / trackpad: every scroll gesture swaps to the next/previous review */
function onWheel(event) {
  console.log("wheel", event.deltaY);           // TEMP: shows in the Console if the wheel is detected
  event.preventDefault();                       // never scroll the page itself
  if (Date.now() - lastSwap > PAUSE && Math.abs(event.deltaY) > 2) {
    show(current + (event.deltaY > 0 ? 1 : -1));
  }
}
window.addEventListener("wheel", onWheel, { passive: false, capture: true });
document.addEventListener("wheel", onWheel, { passive: false, capture: true });
window.addEventListener("mousewheel", onWheel, { passive: false, capture: true });

/* Swipe on a phone or tablet */
let touchStart = null;
window.addEventListener("touchstart", function (event) {
  touchStart = event.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchend", function (event) {
  if (touchStart === null) {
    return;
  }
  const moved = touchStart - event.changedTouches[0].clientY;
  touchStart = null;
  if (Math.abs(moved) > 50 && Date.now() - lastSwap > PAUSE) {
    show(current + (moved > 0 ? 1 : -1));
  }
});

/* Arrow keys / Page Up / Page Down */
window.addEventListener("keydown", function (event) {
  if (Date.now() - lastSwap < PAUSE) {
    return;
  }
  if (event.key === "ArrowDown" || event.key === "PageDown") {
    show(current + 1);
  } else if (event.key === "ArrowUp" || event.key === "PageUp") {
    show(current - 1);
  }
});

update();