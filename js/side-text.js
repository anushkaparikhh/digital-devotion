document.querySelectorAll(".side-text").forEach(function (box) {
  var flow = box.querySelector(".side-flow");
  var rects = box.querySelectorAll(".side-rect");
  if (!flow || rects.length < 2) return;

  var html = '<div class="side-content">' + flow.innerHTML + "</div>";

  var left = document.createElement("div");
  left.className = "side-clip";
  left.innerHTML = html;

  var right = document.createElement("div");
  right.className = "side-scroll";
  right.innerHTML = html;

  rects[0].appendChild(left);
  rects[1].appendChild(right);
  flow.style.display = "none";
});