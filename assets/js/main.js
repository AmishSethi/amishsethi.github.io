// All pages load this immediately inside <body>, before their content is painted.
(() => {
  'use strict';
  const body = document.body;
  const base = new URL('../../', document.currentScript.src);
  const home = !body.classList.contains('inner');
  const preference = 'robot-lab-theme';
  const active = body.dataset.section;
  const savedDark = () => {
    try { return localStorage.getItem(preference) !== 'light'; }
    catch { return body.classList.contains('dark'); }
  };
  body.classList.toggle('dark', savedDark());
  const pageLink = (path, label) =>
    `<a href="${new URL(path,base)}" ${active === label ? 'aria-current="page"' : ''}>${label}</a>`;
  const navigation = home
    ? '<button data-scroll="research">Research</button><button data-scroll="writing">Writing</button><button data-project="about">About</button>'
    : pageLink('publications.html','Research') + pageLink('blog.html','Writing') + pageLink('about.html','About');
  body.insertAdjacentHTML('afterbegin', `<header class="bar" id="top">
    <a class="signature" href="${base}" aria-label="Amish Sethi home">
      <img src="${new URL('assets/robot-lab/mark.svg',base)}" width="40" height="40" alt="AS">
      <span>Cambridge, MA &nbsp; <time data-time></time></span>
    </a>
    <nav aria-label="Main">${navigation}
      <a class="cv" href="${new URL('data/cv.pdf',base)}" target="_blank" rel="noopener">CV</a>
      <button type="button" class="theme" aria-label="Toggle color theme">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
          <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/></g>
          <path class="moon" d="M21 14.2a9.5 9.5 0 0 1-11.2-11.3A9.35 9.35 0 1 0 21 14.2Z"/>
        </svg>
      </button>
    </nav>
  </header>`);
  const toggle = document.querySelector('.theme');
  function apply(dark) {
    body.classList.toggle('dark',dark);
    toggle.title = dark ? 'Switch to light mode' : 'Switch to Midnight';
  }
  apply(savedDark());
  toggle.addEventListener('click', () => {
    const dark = !body.classList.contains('dark');
    apply(dark);
    try { localStorage.setItem(preference,dark ? 'dark' : 'light'); } catch {}
  });
  window.addEventListener('storage', event => {
    if (event.key === preference) apply(savedDark());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(savedDark());
  });
  const clock = document.querySelector('[data-time]');
  const format = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'});
  function tick() { clock.textContent = format.format(new Date()); }
  tick();
  setInterval(tick,15000);
})();
