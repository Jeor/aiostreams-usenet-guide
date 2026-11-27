// Run before styles paint. An explicit saved preference wins; new visits use dark.
(() => {
  let theme = 'dark';
  try {
    if (localStorage.getItem('aiostreams-guide-theme') === 'light') theme = 'light';
  } catch { /* Storage can be unavailable in private or restricted browsers. */ }
  document.documentElement.dataset.theme = theme;
})();
