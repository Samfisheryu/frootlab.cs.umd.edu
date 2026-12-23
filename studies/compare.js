const overview = document.querySelector('#overview');
const preview = document.querySelector('#preview');
const openLink = document.querySelector('#open');
const sizeButton = document.querySelector('#size');
const pages = { journal: 'journal.html', network: 'network.html', campus: 'campus.html',
  hybrid: 'hybrid.html', research: '../projects.html?study=hybrid', previous: '../index.html' };

function changeView() {
  const key = location.hash.slice(1);
  const valid = Object.hasOwn(pages, key);
  const tab = key === 'research' ? '#hybrid' : location.hash;
  overview.hidden = valid;
  preview.hidden = openLink.hidden = !valid;
  document.querySelectorAll('header a[href^="#"]').forEach(link => {
    if (link.hash === (valid ? tab : '#all')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (valid) {
    let next = pages[key];
    const current = preview.contentDocument?.URL;
    if (current && ['network', 'campus', 'hybrid'].includes(key)) {
      const url = new URL(current);
      if (url.origin === location.origin && url.searchParams.has('study')) {
        url.searchParams.set('study', key);
        next = url.href;
      }
    }
    openLink.href = next;
    preview.src = next;
  } else {
    preview.removeAttribute('src');
  }
  window.scrollTo(0, 0);
}

for (const option of document.querySelectorAll('[data-view]')) {
  option.href = '#' + option.dataset.view;
}
sizeButton.addEventListener('click', () => {
  const mobile = document.body.classList.toggle('mobile');
  sizeButton.setAttribute('aria-pressed', String(mobile));
  sizeButton.textContent = mobile ? '看桌面' : '看手机';
  document.querySelectorAll('[data-view] img').forEach(img => {
    img.src = 'previews/' + img.parentNode.dataset.view + (mobile ? '-mobile' : '') + '.webp';
    img.width = mobile ? 390 : 1440;
    img.height = mobile ? 844 : 960;
  });
});
window.addEventListener('hashchange', changeView);
changeView();

// External publications and project sites may disallow embedded browsing.
preview.addEventListener('load', () => {
  if (!preview.contentDocument || preview.contentDocument.URL === 'about:blank') return;
  openLink.href = preview.contentDocument.URL;
  for (const link of preview.contentDocument.links) {
    if (link.protocol === 'https:' && link.origin !== location.origin) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
  }
});

// A filter can update the child URL without loading another document.
openLink.addEventListener('click', () => {
  if (preview.contentDocument) openLink.href = preview.contentDocument.URL;
});
