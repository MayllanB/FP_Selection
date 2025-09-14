let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = document.querySelectorAll('.item');
let indicators = document.querySelector('.indicators');
let dots = indicators.querySelectorAll('li');

prevButton.onclick = () => {
    console.log('prev');
}

nextButton.onclick = () => {
    console.log('next');
}