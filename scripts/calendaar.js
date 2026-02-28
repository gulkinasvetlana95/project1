export default function renderCalendar() {

const prevBtn = document.getElementById('prev-btn'); 
const nextBtn = document.getElementById('next-btn'); 
const inputDepart = document.getElementById("calendar_depart"); 
const inputReturn = document.getElementById("calendar_return"); 
const Calendar = document.getElementById("calendar")




const MonthNames = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const DayNames = ["M", "T", "W", "T", "F", "S", "S"];

let currentDate = new Date();
const today = new Date();
today.setHours(0,0,0,0);

let startDate = null;
let endDate = null;


function onDayClick(day, month, year) {
    const clicked = new Date(year, month, day);
    clicked.setHours(0,0,0,0);

    if (clicked < today) return;
    const oneWayChecked = document.getElementById("way").checked;

    if (!startDate) {
        startDate = clicked;
        endDate = null;

        inputDepart.value = formatDate(startDate);
        inputReturn.value = "";
    }
    else if (!endDate && !oneWayChecked) {

        if (clicked < startDate) {
            endDate = startDate;
            startDate = clicked;
        } else {
            endDate = clicked;
        }

        inputDepart.value = formatDate(startDate);  
        inputReturn.value = formatDate(endDate); 
        const applyBtn = document.getElementById("Apply");
        applyBtn.addEventListener("click", () => {
         Calendar.style.display = "none";
});
    }
    else {
        startDate = clicked;
        endDate = null;
        inputDepart.value = formatDate(startDate);
        inputReturn.value = "";
    }

    renderCalendar();
}


function renderMonth(offset, titleId, namesId, daysId) {

    const baseYear = currentDate.getFullYear();
    const baseMonth = currentDate.getMonth();
    const date = new Date(baseYear, baseMonth + offset, 1);

    const y = date.getFullYear();
    const m = date.getMonth();

    document.getElementById(titleId).textContent = `${MonthNames[m]} ${y}`;

    document.getElementById(namesId).innerHTML =
        DayNames.map(d => `<span>${d}</span>`).join('');

    const daysContainer = document.getElementById(daysId);
    daysContainer.innerHTML = "";

    const firstDay = (new Date(y, m, 1).getDay() + 6) % 7;
    const daysInMonth = 32 - new Date(y, m, 32).getDate();

    for (let i = 0; i < firstDay; i++) {
        daysContainer.innerHTML += `<span class="calendar__day-hidden"></span>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const isToday =
            day === new Date().getDate() &&
            m === new Date().getMonth() &&
            y === new Date().getFullYear();

        let isInRange = false;
        if (startDate && endDate) {
            const d = new Date(y, m, day);
            isInRange = d >= startDate && d <= endDate;
        }

      const dateObj = new Date(y, m, day);
dateObj.setHours(0,0,0,0);

const isPast = dateObj < today;

daysContainer.innerHTML += `
    <span class="day 
        ${isToday ? "today" : ""} 
        ${isPast ? "disabled" : ""}
        ${isInRange ? "range" : ""}
        ${startDate && dateObj.getTime() === startDate.getTime() ? "start" : ""}
        ${endDate && dateObj.getTime() === endDate.getTime() ? "end" : ""}"
        data-year="${y}"
        data-month="${m}"
        data-day="${day}">
        ${day}
    </span>`;
    }

    daysContainer.querySelectorAll(".day").forEach(dayEl => {
        dayEl.addEventListener("click", () => {
            onDayClick(
                parseInt(dayEl.dataset.day),
                parseInt(dayEl.dataset.month),
                parseInt(dayEl.dataset.year)
            );
        });
    });
}


function renderCalendar() {
    renderMonth(0, "month-year-1", "day-names-1", "calendar-days-1");
    renderMonth(1, "month-year-2", "day-names-2", "calendar-days-2");
}



prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});
nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});



document.addEventListener('DOMContentLoaded', function() {
    const calendarDepart = document.getElementById("calendar_depart");
    const calendarReturn = document.getElementById("calendar_return");

    [calendarDepart, calendarReturn].forEach(input => {
        input.addEventListener("click", () => {
            document.getElementById("calendar").style.display = "block"; 
        });
    });
});

function formatDate(date) {
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
}

renderCalendar();
}