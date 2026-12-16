/* SOCIAL PROFILE PAGES: the < and > buttons (or the left / right arrow keys)
   switch between posts. Every post is a ".post" block in the HTML. */
const posts = Array.from(document.querySelectorAll(".post"));
let postNumber = 0;

function showPost(number) {
  postNumber = (number + posts.length) % posts.length;      // after the last post, go back to the first
  posts.forEach(function (post, i) {
    post.hidden = i !== postNumber;
  });
  document.querySelectorAll(".post-scroll").forEach(function (box) {
    box.scrollTop = 0;                                      // each post starts at the top of its comments
  });
}

document.querySelector(".arrow-prev").addEventListener("click", function () {
  showPost(postNumber - 1);
});

document.querySelector(".arrow-next").addEventListener("click", function () {
  showPost(postNumber + 1);
});

window.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    showPost(postNumber - 1);
  } else if (event.key === "ArrowRight") {
    showPost(postNumber + 1);
  }
});