/* ==========================================================
   DONATION PAGE
   Pressing "Donate" hides the bank details + form and shows the
   video frame with "You have been blessed!"
   ========================================================== */
const donateForm = document.getElementById("donate-form");
const donateStart = document.getElementById("donate-start");
const donateThanks = document.getElementById("donate-thanks");
const donationVideo = document.getElementById("donation-video");

// The grey frame stays visible until the video file has loaded
donationVideo.addEventListener("loadeddata", function () {
  donationVideo.classList.add("ready");
});

donateForm.addEventListener("submit", function (event) {
  event.preventDefault();                    // stay on this page
  donateStart.hidden = true;
  donateThanks.hidden = false;
  donationVideo.play().catch(function () {});   // starts the video (ignored if there is no video file yet)
});
