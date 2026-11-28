const filters = document.querySelector('.projects-filters');
const filterButtons = [...filters.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-project-kind]')];
const status = document.querySelector('.project-filter-status');

filters.hidden = false;
status.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('[data-filter]');
  if (!selected) return;

  const category = selected.dataset.filter;
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button === selected));
  });

  let visible = 0;
  cards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.projectKind !== category;
    if (!card.hidden) visible += 1;
  });
  status.textContent = visible === 1 ? '1 project shown' : visible + ' projects shown';
});
