const menu = document.getElementById('menu');
const menudropdown = document.querySelector('.menudropdown');

menu.addEventListener('click', () => {
    menudropdown.classList.toggle('active');
});