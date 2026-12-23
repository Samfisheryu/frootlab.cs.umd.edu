// Without JS these are ordinary links to four sections of the same document.
const directory = document.querySelector('#directory');
const links = Array.from(directory.querySelectorAll('nav a'));
function show(section) {
  for (const link of links) {
    const current = link.hash === section;
    if (current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    directory.querySelector(link.hash).hidden = !current;
  }
}
function restore() {
  show(links.some(link => link.hash === location.hash) ? location.hash : links[0].hash);
}
for (const link of links) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    show(link.hash);
  });
}
directory.classList.add('enhanced');
restore();
window.addEventListener('popstate', restore);
