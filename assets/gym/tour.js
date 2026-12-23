(() => {
  const viewer = document.querySelector('.viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const links = Array.from(document.querySelectorAll('.gallery a'));
  const figure = viewer.querySelector('figure');
  const count = viewer.querySelector('.viewer-count');
  const close = viewer.querySelector('.viewer-close');
  let current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const photo = new Image(840, 1120);
    const caption = document.createElement('figcaption');
    photo.alt = '';
    photo.src = link.href;
    caption.textContent = link.querySelector('img').alt;
    count.textContent = (current + 1) + ' / ' + links.length;
    figure.replaceChildren(photo, caption);
  }

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
