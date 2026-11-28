const studioHeader = document.querySelector('.site-header');
const studioMenu = studioHeader.querySelector('.studio-menu-toggle');
const studioNavigation = document.getElementById('studio-navigation');

studioHeader.classList.add('has-studio-menu');
studioMenu.hidden = false;

function closeStudioMenu() {
  studioMenu.setAttribute('aria-expanded', 'false');
}

studioMenu.addEventListener('click', () => {
  const expanded = studioMenu.getAttribute('aria-expanded') === 'true';
  studioMenu.setAttribute('aria-expanded', String(!expanded));
});

studioNavigation.addEventListener('click', closeStudioMenu);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && studioMenu.offsetWidth && studioMenu.getAttribute('aria-expanded') === 'true') {
    closeStudioMenu();
    studioMenu.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!studioHeader.contains(event.target)) closeStudioMenu();
});
