/* ==========================================================
   ONLINE PRAYER SERVICE FORM
   - picking dates fills in Day, Total Weeks and Total Days
   - Total amount = price of the chosen Archanai (per day) x Total Days
   - pressing Send shows "You are blessed"
   ========================================================== */
const form     = document.getElementById("service-form");
const archanai = document.getElementById("archanai");
const startDate = document.getElementById("start-date");
const endDate   = document.getElementById("end-date");
const day       = document.getElementById("day");
const weeks     = document.getElementById("total-weeks");
const days      = document.getElementById("total-days");
const total     = document.getElementById("total");

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Dates changed: work out the day name, weeks and days */
function updateDates() {
  if (startDate.value) {
    const start = new Date(startDate.value + "T00:00:00");
    day.value = WEEKDAYS[start.getDay()];
    endDate.min = startDate.value;                       // the end date can't be before the start

    if (endDate.value) {
      const end = new Date(endDate.value + "T00:00:00");
      const count = Math.round((end - start) / 86400000) + 1;   // both days are counted
      if (count > 0) {
        days.value = count;
        weeks.value = Math.ceil(count / 7);
      }
    }
  }
  updateTotal();
}

/* Price x days */
function updateTotal() {
  const pricePerDay = Number(archanai.value) || 0;
  const numberOfDays = Number(days.value) || 0;
  total.textContent = "$" + (pricePerDay * numberOfDays).toFixed(2);
}

startDate.addEventListener("change", updateDates);
endDate.addEventListener("change", updateDates);
archanai.addEventListener("change", updateTotal);
days.addEventListener("input", updateTotal);      // you can also type the number of days yourself

form.addEventListener("submit", function (event) {
  event.preventDefault();                          // stay on this page
  alert("You are blessed");
});