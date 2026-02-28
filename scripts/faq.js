export default function faq() {
const questionBoxes = document.querySelectorAll(".faq_question-box");
questionBoxes.forEach(item => {
    item.addEventListener("click", (e) => {
        console.log(item.children[1]);
        item.nextElementSibling.classList.toggle("faq_answer--visible");
        item.children[1].classList.toggle("faq_plus-icon--clicked");
    })
});
}