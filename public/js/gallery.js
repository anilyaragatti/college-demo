(() => {
  const filters = [...document.querySelectorAll('[data-gallery-filter]')];
  const tiles = [...document.querySelectorAll('.gallery-tile')];
  const dialog = document.querySelector('.gallery-lightbox');
  if (!dialog || !tiles.length) return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let visible = tiles;
  let current = 0;
  let opener;
  let touchStart;

  filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.galleryFilter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    tiles.forEach(tile => { tile.hidden = category !== 'all' && tile.dataset.category !== category; });
    visible = tiles.filter(tile => !tile.hidden);
  }));

  function display(index) {
    current = (index + visible.length) % visible.length;
    const tile = visible[current];
    const source = tile.querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    caption.textContent = tile.querySelector('figcaption').textContent;
  }

  tiles.forEach(tile => tile.querySelector('[data-gallery-open]').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    opener = event.currentTarget;
    display(visible.indexOf(tile));
    dialog.showModal();
  }));
  dialog.querySelector('[data-lightbox-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => display(current - 1));
  dialog.querySelector('[data-lightbox-next]').addEventListener('click', () => display(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      display(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('close', () => opener?.focus());
  image.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
  image.addEventListener('touchend', event => {
    if (touchStart === undefined) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 45) display(current + (distance < 0 ? 1 : -1));
    touchStart = undefined;
  }, { passive: true });
})();
