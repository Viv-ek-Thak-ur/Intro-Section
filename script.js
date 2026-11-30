const nav = document.querySelector('nav');
const overlay = document.querySelector('.overlay');
const toggles = document.querySelectorAll('button.nav-link');

function setMenu(open) {
  nav.classList.toggle('show', open);
  overlay.classList.toggle('show', open);
}
document.querySelector('.open-menu').addEventListener('click', () => setMenu(true));
document.querySelector('.close-menu').addEventListener('click', () => setMenu(false));
overlay.addEventListener('click', () => setMenu(false));

function setDropdown(btn, open) {
  const list = btn.nextElementSibling;
  list.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  btn.querySelector('.arrow').src = `./assets/images/icon-arrow-${open ? 'up' : 'down'}.svg`;
}
toggles.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !btn.nextElementSibling.classList.contains('open');
    toggles.forEach((b) => setDropdown(b, false));
    setDropdown(btn, willOpen);
  });
});
document.addEventListener('click', () => toggles.forEach((b) => setDropdown(b, false)));
