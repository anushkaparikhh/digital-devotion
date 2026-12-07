/* ==========================================================
   MUSIC - the round button pauses / plays the page's music.
   The choice is remembered when you move to the next page.
   Each page has its own <audio id="music" src="..."> in the HTML.
   ========================================================== */
const music = document.getElementById("music");
const button = document.querySelector(".pause-button");

let paused = false;
try {
  paused = sessionStorage.getItem("musicPaused") === "yes";
} catch (error) {}

function showButton() {
  button.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
}

function playMusic() {
  if (paused) {
    return;
  }
  // browsers may block sound until the first click, so try again on a click
  music.play().catch(function () {
    document.addEventListener("click", playMusic, { once: true });
  });
}

button.addEventListener("click", function () {
  paused = !paused;
  try {
    sessionStorage.setItem("musicPaused", paused ? "yes" : "no");
  } catch (error) {}

  showButton();
  if (paused) {
    music.pause();
  } else {
    playMusic();
  }
});

showButton();
if (paused) {
  music.autoplay = false;
  music.pause();
} else {
  playMusic();
}