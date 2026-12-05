const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('site-nav');
const compactHeader = window.matchMedia('(max-width: 760px)');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && compactHeader.matches && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

siteNav.addEventListener('click', (event) => {
  if (compactHeader.matches && event.target.closest('a')) setMenuOpen(false);
});

compactHeader.addEventListener('change', () => {
  if (compactHeader.matches && siteNav.contains(document.activeElement)) menuToggle.focus();
  setMenuOpen(false);
});
