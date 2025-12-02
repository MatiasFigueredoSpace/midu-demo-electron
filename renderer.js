const $ = selector => document.querySelector(selector);

const $count = $('#count');
const $btn = $('#btn');

$btn.addEventListener('click', () => {
    const count = +$count.innerText;
    $count.innerHTML = (count + 1).toString();
});

window.electronApi.onUpdateTheme((event, theme) => {
    const root = document.documentElement;
    root.style.setProperty('--schene', theme);
});