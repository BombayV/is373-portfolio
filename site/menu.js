const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-menu');
const closeButton = menu.querySelector('.menu-close');
menuButton.addEventListener('click', () => {
  menu.showModal();
  menuButton.setAttribute('aria-expanded', 'true');
});
closeButton.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => menuButton.setAttribute('aria-expanded', 'false'));
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => menu.close());
});
window.matchMedia('(min-width: 801px)').addEventListener('change', event => {
  if (event.matches && menu.open) menu.close();
});
