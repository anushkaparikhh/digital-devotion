const form     = document.getElementById("service-form");
const archanai = document.getElementById("archanai");
const startDate = document.getElementById("start-date");
const endDate   = document.getElementById("end-date");
const day       = document.getElementById("day");
const weeks     = document.getElementById("total-weeks");
const days      = document.getElementById("total-days");
const total     = document.getElementById("total");

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];


function updateDates() {
  if (startDate.value) {
    const start = new Date(startDate.value + "T00:00:00");
    day.value = WEEKDAYS[start.getDay()];
    endDate.min = startDate.value;                       

    if (endDate.value) {
      const end = new Date(endDate.value + "T00:00:00");
      const count = Math.round((end - start) / 86400000) + 1;   
      if (count > 0) {
        days.value = count;
        weeks.value = Math.ceil(count / 7);
      }
    }
  }
  updateTotal();
}


function updateTotal() {
  const pricePerDay = Number(archanai.value) || 0;
  const numberOfDays = Number(days.value) || 0;
  total.textContent = "$" + (pricePerDay * numberOfDays).toFixed(2);
}

startDate.addEventListener("change", updateDates);
endDate.addEventListener("change", updateDates);
archanai.addEventListener("change", updateTotal);
days.addEventListener("input", updateTotal);      

form.addEventListener("submit", function (event) {
  event.preventDefault();                        
  alert("You are blessed!");
});