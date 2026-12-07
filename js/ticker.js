/* ==========================================================
   TICKER - the red text that loops around the edge of the window.
   The words are written once in the HTML. This script
   1. draws the path around the window (and redraws it if the window is resized)
   2. repeats the words to fill the path
   3. sets how far they slide before starting again
   ========================================================== */
const SPEED = 30;     // how fast the text moves (higher = faster)
const MARGIN = 35;    // distance from the window edge to the line the text sits on
const CORNER = 10;    // how round the corners are

const svg = document.querySelector(".ticker");
const path = document.getElementById("ticker-path");
const loop = document.querySelector(".ticker textPath");
const slide = loop.querySelector("animate");

// non-breaking spaces keep the spacing exact
const copy = loop.firstChild.nodeValue.trim().replace(/ /g, "\u00A0") + "\u00A0";

function fitTicker() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const m = MARGIN;
  const r = CORNER;

  // 1. rounded rectangle just inside the window edge, going clockwise
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  path.setAttribute("d",
    "M" + (m + r) + " " + m +
    " H" + (w - m - r) +
    " A" + r + " " + r + " 0 0 1 " + (w - m) + " " + (m + r) +
    " V" + (h - m - r) +
    " A" + r + " " + r + " 0 0 1 " + (w - m - r) + " " + (h - m) +
    " H" + (m + r) +
    " A" + r + " " + r + " 0 0 1 " + m + " " + (h - m - r) +
    " V" + (m + r) +
    " A" + r + " " + r + " 0 0 1 " + (m + r) + " " + m + " Z");

  // 2. repeat the words until they are longer than the path
  loop.firstChild.nodeValue = copy;
  const width = loop.getComputedTextLength();                 // length of one copy
  const copies = Math.ceil(path.getTotalLength() / width) + 2;
  loop.firstChild.nodeValue = copy.repeat(copies);

  // 3. slide exactly one copy, then start again
  slide.setAttribute("to", -width);
  slide.setAttribute("dur", width / SPEED + "s");
}

document.fonts.ready.then(fitTicker);
window.addEventListener("resize", fitTicker);