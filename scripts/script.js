import showToast from './toast.js'
import faq from './faq.js';
import  renderCalendar from './calendaar.js';
import cities from './cities.js';
import radio from './radio-btn.js';

showToast({
        type: 'success',
        title: 'укажите путь',
        text: 'укажите дату'
     });
cities();
faq();
radio();
renderCalendar();



// Счетчик количества людей
const peopleCount = document.getElementById('people');
const plus = document.getElementById('plus-btn');
const minus = document.getElementById('minus-btn');

let people = parseInt(peopleCount.textContent);
const minPeople = 1;
const maxPeople = 100;

minus.addEventListener('click', () => {
    if (people > minPeople) {
        people--;
        peopleCount.textContent = people;
    }
});

plus.addEventListener('click', () => {
    if (people < maxPeople) {
        people++;
        peopleCount.textContent = people;
    }
});

//Кнопки reset и apply для календаря

 let startDate = null;
 let endDate = null;

const resetBtn = document.getElementById("Reset");
const applyBtn = document.getElementById("Apply");
const inputDepart = document.getElementById("calendar_depart");
const inputReturn = document.getElementById("calendar_return");


resetBtn.addEventListener("click", () => {

    inputDepart.value = "";
    inputReturn.value = "";

    renderCalendar();
});


applyBtn.addEventListener("click", () => {
    if (!startDate) return;

    if (startDate && !endDate) {
        inputDepart.value = formatDate(startDate);
        inputReturn.value = "";
    }

    if (startDate && endDate) {
        inputDepart.value = formatDate(startDate);
        inputReturn.value = formatDate(endDate);
    }

    document.getElementById("calendar").style.display = "none";
});

//боковое меню 
const borderBtn = document.querySelector(".header_border-menu");
const menuBtn = document.querySelector(".header__menu");

borderBtn.addEventListener('click', () => { 
    menuBtn.classList.toggle('header__menu--visible')

    const MenuCloseBtn = document.getElementById('menu-close-btn')
     MenuCloseBtn.addEventListener('click', () =>
        menuBtn.classList.toggle('header__menu--visible')
    )
    
});

// всплывающие окна
const city = document.getElementById('city');
const calendar = document.getElementById('calendar')

city.addEventListener('click', () => {

    if (!city.value.trim()) {
        showToast({
            type: 'error',
            title: 'Ошибка',
            text: 'Укажите путь'
        });
        return;
    }

     if (!calendar.value.trim()) {
        showToast({
            type: 'error',
            title: 'Ошибка',
            text: 'Укажите дату'
        });
        return;
    }

    
    showToast({
        type: 'success',
        title: 'Успех',
        text: 'Все данные заполнены!'
    });
});
const findBtn = document.getElementById("readi-btn");

findBtn.addEventListener("click", () => {
    const cityValue = document.getElementById("city").value.trim();
    const whereValue = document.getElementById("wherecity").value.trim();
    const inputDepart = document.getElementById("calendar_depart");
     const inputReturn = document.getElementById("calendar_return");


    const departValue = inputDepart.value.trim();
    const returnValue = inputReturn.value.trim();
    const oneWay = document.getElementById("way");

    
    if (!cityValue  || !whereValue || !departValue || (!oneWay.checked && !returnValue)); {
        showToast({
           type: 'success',
            title: 'Your ticket has been sent to your email.',
            text: 'Thank you for choosing us'
        });
        return;
    }

});

