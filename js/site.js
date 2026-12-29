// Colour mode. The page opens dark unless this visitor chose light before.
// This file loads in the head without defer, so the page never flashes the wrong colours.

const root = document.documentElement;

try {
  if (localStorage.getItem('mode') === 'light') root.dataset.mode = 'light';
} catch {
  // Private windows can refuse storage. The choice then lasts for one page.
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.mode');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function update() {
    button.setAttribute('aria-pressed', String(root.dataset.mode === 'light'));
    themeColor.content = getComputedStyle(root).getPropertyValue('--blue').trim();
  }

  button.addEventListener('click', () => {
    root.dataset.mode = root.dataset.mode === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('mode', root.dataset.mode);
    } catch {
      // See above.
    }
    update();
  });

  update();
});
