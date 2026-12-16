const stage = document.querySelector(".review-stage");
const reviews = Array.from(stage.querySelectorAll(".review"));

const PAUSE = 900;         
let current = 0;
let lastSwap = 0;
let lastWheel = 0;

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
    review.classList.toggle("active", i === current);   
    review.classList.toggle("before", i < current);     
  });
  reviews[current].scrollTop = 0;
}


function onWheel(event) {
  if (event.target.closest(".side-scroll")) {
    return;                                     
  }
  event.preventDefault();                      
  if (Date.now() - lastSwap > PAUSE && Math.abs(event.deltaY) > 2) {
    show(current + (event.deltaY > 0 ? 1 : -1));
  }
}
window.addEventListener("wheel", onWheel, { passive: false, capture: true });
document.addEventListener("wheel", onWheel, { passive: false, capture: true });
window.addEventListener("mousewheel", onWheel, { passive: false, capture: true });


let touchStart = null;
window.addEventListener("touchstart", function (event) {
  touchStart = event.target.closest(".side-scroll") ? null : event.touches[0].clientY;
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