/* foldable card display */
function initFoldableCards() {
  document.querySelectorAll('.card-header').forEach(h3 => {
    h3.addEventListener('click', () => {
      const body = h3.nextElementSibling;
      if (!body) return;
      if (body.classList.contains('open')) {
        body.style.maxHeight = '0px';
        body.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px';
        body.classList.add('open');
      }
    });
  });
}

// run on first paint
document.addEventListener('DOMContentLoaded', () => {
  initFoldableCards();
});