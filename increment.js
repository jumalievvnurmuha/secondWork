const countDisplay = document.querySelector('#count');
const btnPlus = document.querySelector('.increment');
const btnMinus = document.querySelector('.decrement');

let count = 0;

btnPlus.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
    countDisplay.style.color = 'green';
});

btnMinus.addEventListener('click', () => {
    if (count > 0) {
    count--;
    countDisplay.textContent = count;
    countDisplay.style.color = 'red';
}
});