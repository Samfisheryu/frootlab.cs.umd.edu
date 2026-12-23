// Keep each preview on its own design without copying the four content pages.
(() => {
  const study = new URLSearchParams(location.search).get('study');
  if (study !== 'network' && study !== 'campus') return;
  const campus = study === 'campus';
  const root = document.documentElement;
  root.dataset.study = study;
  document.querySelector('meta[name=color-scheme]').content = campus ? 'light' : 'dark';
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'studies/interior.css';
  document.head.append(style);

  const home = 'studies/' + study + '.html';
  const header = document.querySelector('.site-header');
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Lab');
  for (const [path, label] of [
    ['projects.html', 'Projects'], ['publications.html', campus ? 'Publications' : 'Papers'],
    ['team.html', 'People'], ['news.html', 'News'], [home + '#join', 'Join us']
  ]) {
    const link = document.createElement('a');
    link.href = path;
    link.textContent = label;
    if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
    nav.append(link);
  }

  const brand = document.createElement('a');
  brand.href = home;
  brand.className = 'wordmark';
  brand.setAttribute('aria-label', 'FROOT Lab home');
  brand.innerHTML = campus
    ? 'FROOT<br>Lab <svg width="48" viewBox="0 0 48 52" aria-hidden="true"><use href="studies/media/marks.svg#campus"/></svg>'
    : '<svg width="48" height="36" viewBox="0 0 52 38" aria-hidden="true"><use href="studies/media/marks.svg#network"/></svg> FROOT Lab';
  header.className = 'masthead';
  header.replaceChildren(brand);
  if (campus) {
    const school = document.createElement('a');
    school.href = 'https://www.cs.umd.edu/';
    school.className = 'school';
    school.innerHTML = 'Department of Computer Science<br>University of Maryland';
    header.append(school);
  }
  header.append(nav);

  for (const link of document.querySelectorAll('a[href]')) {
    const path = link.getAttribute('href');
    if (/^(projects|publications|news|team)\.html([?#]|$)/.test(path)) {
      const url = new URL(link.href);
      url.searchParams.set('study', study);
      link.href = url;
    } else if (path.startsWith('index.html')) {
      link.href = home + link.hash;
    }
  }
})();
