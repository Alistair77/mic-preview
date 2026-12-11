for (const video of document.querySelectorAll('video')) {
  video.addEventListener('mouseenter', () => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
  });
  video.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
}
for (const menu of document.querySelectorAll('header details')) {
  menu.addEventListener('click', event => {
    if (event.target === menu || event.target.closest('a[href]')) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}
