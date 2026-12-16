const form = document.getElementById("archanai-form");
const archanai = document.getElementById("archanai");
const total = document.getElementById("total");

function updateTotal() {
  const archanaiPrice = Number(archanai.value) || 0;

  const chosenOffering = document.querySelector('input[name="offering"]:checked');
  const offeringPrice = chosenOffering ? Number(chosenOffering.value) : 0;

  total.textContent = "$" + (archanaiPrice + offeringPrice).toFixed(2);
}

form.addEventListener("change", updateTotal);  

form.addEventListener("submit", function (event) {
  event.preventDefault();                      
  alert("You have been blessed!");
});
