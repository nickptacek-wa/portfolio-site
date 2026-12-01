// Runs in <head> before first paint: pick the theme so the page never flashes.
// A choice made with the toggle is remembered; otherwise follow the device.
(function () {
  var root = document.documentElement;
  var stored = null;
  root.classList.replace('no-js', 'js');
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  var system = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = stored === 'light' || stored === 'dark' ? stored : system;
})();
