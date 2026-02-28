export default function radio() {
const roundTrip = document.getElementById("trip");
const calendarDepart = document.getElementById("calendar_depart");
const calendarReturn = document.getElementById("calendar_return");
const oneWay = document.getElementById("way");

function calendarBtn() {
  if (oneWay.checked) {
    calendarReturn.disabled = true;
    calendarReturn.value = ""; 
    calendarReturn.classList.add("disabled-date");
  } else {
    calendarReturn.disabled = false;
    calendarReturn.classList.remove("disabled-date");
  }
}

roundTrip.addEventListener("change", calendarBtn);
oneWay.addEventListener("change", calendarBtn);

calendarBtn();
}