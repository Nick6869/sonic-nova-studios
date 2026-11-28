const coloringDialog = document.querySelector('.coloring-preview-dialog');
const previewTitle = document.getElementById('coloring-preview-title');
const previewImage = document.querySelector('.coloring-preview-image');

if (typeof coloringDialog.showModal === 'function') {
  document.querySelectorAll('[data-coloring-preview]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

      event.preventDefault();
      const label = link.querySelector('span').textContent;
      const image = new Image(1020, 1320);
      image.src = link.href;
      image.alt = label + ' coloring page';
      previewTitle.textContent = label;
      previewImage.replaceChildren(image);
      coloringDialog.showModal();
    });
  });

  coloringDialog.addEventListener('click', (event) => {
    if (event.target === coloringDialog) coloringDialog.close();
  });
}
