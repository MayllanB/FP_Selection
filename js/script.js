let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = document.querySelectorAll('.item');
let indicators = document.querySelector('.indicators');
let dots = indicators.querySelectorAll('li');
let list = container.querySelector('.list');

let active = 0;
let firstPosition = 0;
let lastPosition = items.length - 1;

function setSlider() {
    let itemOld = container.querySelector('.item.active');
    itemOld.classList.remove('active');

    indicators.querySelector('.number').innerText = (active + 1).toString().padStart(2, '0');

    let dotOld = indicators.querySelector('li.active');
    dotOld.classList.remove('active');
    dots[active].classList.add('active');
}

nextButton.onclick = () => {   
    list.style.setProperty('--calculation', 1);

    //lembrando que isso aqui é um operador ternário igual ao if/else
        active = active + 1 > lastPosition ? firstPosition : active + 1;
    setSlider();
    items[active].classList.add('active');
}

prevButton.onclick = () => {
    list.style.setProperty('--calculation', -1);

    active = active - 1 < firstPosition ? lastPosition : active - 1;
    setSlider();
    items[active].classList.add('active');

}