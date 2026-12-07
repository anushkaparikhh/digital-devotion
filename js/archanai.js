/* ==========================================================
   ARCHANAI + OFFERING FORM
   Total amount = price of the archanai + price of the chosen offering.
   Pressing Send shows "You have been blessed".
   ========================================================== */
const form = document.getElementById("archanai-form");
const archanai = document.getElementById("archanai");
const total = document.getElementById("total");

function updateTotal() {
  const archanaiPrice = Number(archanai.value) || 0;

  const chosenOffering = document.querySelector('input[name="offering"]:checked');
  const offeringPrice = chosenOffering ? Number(chosenOffering.value) : 0;

  total.textContent = "$" + (archanaiPrice + offeringPrice).toFixed(2);
}

form.addEventListener("change", updateTotal);   // runs when the archanai or an offering is changed

form.addEventListener("submit", function (event) {
  event.preventDefault();                        // stay on this page
  alert("You have been blessed");
});
