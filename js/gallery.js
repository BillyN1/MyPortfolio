// Draws the photographs listed in photos.js into every element with data-gallery.

const siteRoot = new URL('..', document.currentScript.src);

/**
 * Splits pictures into full-width rows, keeping their order.
 *
 * A row's height is its width divided by the sum of its pictures' aspect ratios, so rows
 * whose sums are close to `target` come out at similar heights. This picks the split with
 * the least total squared distance from the target, and returns the CSS width of each picture.
 */
function justify(ratios, target) {
  const best = [{ cost: 0, start: 0 }];
  for (let end = 1; end <= ratios.length; end++) {
    best[end] = { cost: Infinity, start: 0 };
    let sum = 0;
    for (let start = end - 1; start >= 0; start--) {
      sum += ratios[start];
      const cost = best[start].cost + (sum - target) ** 2;
      if (cost < best[end].cost) best[end] = { cost, start };
    }
  }

  const widths = [];
  for (let end = ratios.length; end > 0; end = best[end].start) {
    const row = ratios.slice(best[end].start, end);
    // With only a picture or two, leave space at the side rather than blow them up.
    const sum = Math.max(
      row.reduce((a, b) => a + b, 0),
      target * 0.6,
    );
    const gaps = row.length - 1;
    widths.unshift(
      ...row.map((r) => `calc((100% - ${gaps} * var(--gap)) * ${(r / sum).toFixed(5)} - 0.02px)`),
    );
  }
  return widths;
}

function element(tag, properties = {}, ...children) {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
}

function drawGallery(container, folder, photos) {
  const ratios = photos.map((photo) => photo.width / photo.height);
  // Row lengths for wide screens, tablets and phones.
  const wide = justify(ratios, 6.2);
  const medium = justify(ratios, 4.2);
  const narrow = justify(ratios, 2.4);

  const links = photos.map((photo) => {
    const image = element('img', {
      src: new URL(`photos/${folder}/small/${photo.file}`, siteRoot),
      alt: photo.alt,
      width: photo.width,
      height: photo.height,
      loading: 'lazy',
    });
    return element('a', { href: new URL(`photos/${folder}/${photo.file}`, siteRoot) }, image);
  });

  const list = element('ul', { className: 'gallery' });
  links.forEach((link, i) => {
    const item = element('li', {}, link);
    item.style.setProperty('--r', ratios[i]);
    item.style.setProperty('--wide', wide[i]);
    item.style.setProperty('--medium', medium[i]);
    item.style.setProperty('--narrow', narrow[i]);
    list.append(item);
  });

  // The large view, in a native dialog.
  const picture = element('img');
  const title = element('strong');
  const details = element('span');
  const previous = element('button', { type: 'button', textContent: 'Previous' });
  const next = element('button', { type: 'button', textContent: 'Next' });
  const close = element('button', { type: 'button', textContent: 'Close' });
  const viewer = element(
    'dialog',
    { className: 'viewer' },
    element('figure', {}, picture, element('figcaption', {}, title, ' ', details)),
    element('div', { className: 'viewer-controls' }, previous, next, close),
  );
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    picture.src = links[current].href;
    picture.alt = photo.alt;
    title.textContent = photo.title ?? '';
    details.textContent = [photo.place, photo.date, photo.camera, photo.film]
      .filter(Boolean)
      .join(', ');
  }

  links.forEach((link, i) => {
    link.addEventListener('click', (event) => {
      // Let people open a picture in a new tab.
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      show(i);
      viewer.showModal();
    });
  });
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('close', () => links[current].focus());

  const label = container.getAttribute('aria-label');
  container.removeAttribute('aria-label');
  list.setAttribute('aria-label', label);
  viewer.setAttribute('aria-label', label);
  container.append(list, viewer);
}

if (PHOTOS.film.length) {
  document.querySelector('[data-photos]').hidden = false;
}

document.querySelectorAll('[data-gallery]').forEach((container) => {
  const folder = container.dataset.gallery;
  if (PHOTOS[folder].length) drawGallery(container, folder, PHOTOS[folder]);
});
