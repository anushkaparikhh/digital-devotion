const SPEED = 30;    
const MARGIN = 35;    
const CORNER = 10;    

const svg = document.querySelector(".ticker");
const path = document.getElementById("ticker-path");
const loop = document.querySelector(".ticker textPath");
const slide = loop.querySelector("animate");


const copy = loop.firstChild.nodeValue.trim().replace(/ /g, "\u00A0") + "\u00A0";

function fitTicker() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const m = MARGIN;
  const r = CORNER;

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


  loop.firstChild.nodeValue = copy;
  const width = loop.getComputedTextLength();                 
  const copies = Math.ceil(path.getTotalLength() / width) + 2;
  loop.firstChild.nodeValue = copy.repeat(copies);


  slide.setAttribute("to", -width);
  slide.setAttribute("dur", width / SPEED + "s");
}

document.fonts.ready.then(fitTicker);
window.addEventListener("resize", fitTicker);