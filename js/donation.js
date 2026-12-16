const donateForm = document.getElementById("donate-form");
const donateStart = document.getElementById("donate-start");
const donateThanks = document.getElementById("donate-thanks");
const donationVideo = document.getElementById("donation-video");

donateForm.addEventListener("submit", function (event) {
  event.preventDefault();                        
  donateStart.hidden = true;
  donateThanks.hidden = false;
  donationVideo.src = donationVideo.dataset.src;   
});