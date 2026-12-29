(function () {
  const root = document.documentElement;
  function syncScreenshots() {
    const dark = root.dataset.theme === 'dark';
    const english = root.dataset.lang === 'en';
    document.querySelectorAll('img[data-screenshot-light]').forEach((image) => {
      const source = english
        ? (dark ? image.dataset.screenshotEnDark : image.dataset.screenshotEnLight)
        : (dark ? image.dataset.screenshotDark : image.dataset.screenshotLight);
      if (source && image.getAttribute('src') !== source) image.src = source;
    });
  }

  syncScreenshots();
  new MutationObserver(syncScreenshots).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme', 'data-lang'],
  });
  document.addEventListener('fh:lang-change', syncScreenshots);
})();
