// Keep each preview on its own design without copying the four content pages.
(() => {
  const study = new URLSearchParams(location.search).get('study');
  if (!['network', 'campus', 'hybrid'].includes(study)) return;
  const hybrid = study === 'hybrid';
  const campus = study === 'campus' || hybrid;
  const root = document.documentElement;
  root.dataset.study = study;
  if (campus) root.classList.add('campus-layout');
  document.querySelector('meta[name=color-scheme]').content = campus ? 'light' : 'dark';
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'studies/interior.css';
  document.head.append(style);

  const home = 'studies/' + study + '.html';
  const header = document.querySelector('.site-header');
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Lab');
  const items = [
    ['projects.html', hybrid ? 'Research' : 'Projects'], ['publications.html', campus ? 'Publications' : 'Papers'],
    ['team.html', 'People']
  ];
  const news = ['news.html', 'News'];
  if (study === 'campus') items.push(news);
  else items.unshift(news);
  items.push([hybrid ? 'join.html?study=hybrid' : home + '#join', 'Join us']);
  for (const [path, label] of items) {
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
  brand.innerHTML = study === 'campus'
    ? 'FROOT<br>Lab <svg width="48" viewBox="0 0 48 52" aria-hidden="true"><use href="studies/media/marks.svg#campus"/></svg>'
    : '<img src="assets/img/logo/froot-lab.png" alt="Froot Lab" width="1254" height="1254">';
  if (study !== 'campus') {
    document.querySelectorAll('link[rel="icon"][type="image/png"]').forEach(el => el.remove());
    document.querySelector('link[rel="icon"]').href = 'assets/img/logo/leaf-o.svg';
    document.querySelector('link[rel="apple-touch-icon"]').href = 'assets/img/logo/froot-lab.png';
  }
  header.className = 'masthead';
  header.replaceChildren(brand);
  if (campus) {
    const school = document.createElement('a');
    school.href = 'https://www.cs.umd.edu/';
    school.className = 'school';
    school.innerHTML = 'Department of Computer Science<br>University of Maryland';
    if (hybrid) school.prepend('@\u00a0');
    header.append(school);
  }
  header.append(nav);
  if (hybrid) {
    const github = document.createElement('a');
    github.href = 'https://github.com/Froot-NetSys';
    github.textContent = 'GitHub';
    github.className = 'github';
    header.append(github);

    for (const title of document.querySelectorAll('.page-content h2')) {
      title.textContent = title.textContent.replace('Froots', 'Students');
    }

    const alumni = document.querySelector('.team-grid.alumni');
    if (alumni) {
      const list = document.createElement('ul');
      list.className = 'people-list';
      list.setAttribute('role', 'list');
      for (const card of alumni.children) {
        const item = document.createElement('li');
        item.id = card.id;
        const role = card.querySelector('.role');
        role.textContent = '(' + role.textContent + ')';
        item.append(...card.querySelector('h3').childNodes, ' ', role);
        list.append(item);
      }
      alumni.replaceWith(list);
    }

    const grid = document.querySelector('.linkedin-grid');
    if (grid) {
      const panel = document.createElement('aside');
      panel.className = panel.id = 'linkedin';
      panel.setAttribute('aria-label', 'Selected posts from Prof. Liu');
      grid.previousElementSibling.remove();
      grid.previousElementSibling.remove();
      grid.setAttribute('aria-label', 'LinkedIn posts');
      grid.setAttribute('role', 'group');
      grid.tabIndex = 0;
      grid.dataset.feed = 'studies/linkedin.json';
      panel.append(grid);
      document.querySelector('.section-intro').replaceWith(panel);
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'studies/linkedin.css?v=posts5';
      const script = document.createElement('script');
      script.src = 'studies/linkedin.js?v=posts5';
      document.head.append(css, script);
    }

    const index = document.querySelector('#research-index');
    if (index) {
      document.title = 'Research | FROOT Lab';
      const heading = document.querySelector('main h1');
      heading.textContent = 'Research';
      heading.after(index.content.cloneNode(true));
      const funded = document.querySelector('#research');
      funded.textContent = 'Funded projects';
      funded.nextElementSibling.remove();
      const openSource = document.querySelector('.section-subtitle--tight');
      const intro = openSource.nextElementSibling;
      const headingRow = document.createElement('div');
      headingRow.className = 'project-heading';
      const labLink = intro.querySelector('a');
      labLink.textContent = 'Lab GitHub';
      openSource.before(headingRow);
      headingRow.append(openSource, labLink);
      intro.remove();
      const marks = { R2CC: 'r2cc', DMXLab: 'dmxlab', ProjectASAP: 'asap', Faultline: 'faultline' };
      for (const link of document.querySelectorAll('.card h3 a')) {
        const mark = marks[link.textContent];
        if (!mark) continue;
        const image = new Image(42, 42);
        image.alt = '';
        image.src = 'assets/img/research/' + mark + '.svg';
        link.prepend(image);
      }
      const script = document.createElement('script');
      script.src = 'studies/research.js';
      document.head.append(script);
    }
  }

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
