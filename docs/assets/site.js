// SPDX-License-Identifier: Apache-2.0
// Cueline site chrome: release info fill-in, theme toggle, phone menu, "on this page" highlight.
// Nothing here touches the builder (app.js / worker.js); the pages read fine without this file.
'use strict';
(() => {
  const R = window.CUELINE_RELEASE || {};
  const root = document.documentElement;

  // ---- release info: data-rel="key" gets the text, data-rel-href="key" gets a link ----
  const links = R.repo && R.tag ? {
    exe: R.repo + '/releases/download/' + R.tag + '/CuelineBuilder.exe',
    mac: R.repo + '/releases/download/' + R.tag + '/CuelineBuilder-macOS.zip',
    release: R.repo + '/releases/tag/' + R.tag,
  } : {};
  document.querySelectorAll('[data-rel]').forEach((el) => {
    const v = R[el.dataset.rel];
    if (typeof v === 'string' && v) el.textContent = v;
  });
  document.querySelectorAll('[data-rel-href]').forEach((el) => {
    const v = links[el.dataset.relHref];
    if (v) el.href = v;
  });
  const wn = document.getElementById('whatsnew');
  if (wn && Array.isArray(R.whatsNew)) {
    wn.textContent = '';
    for (const [title, text] of R.whatsNew) {
      const li = document.createElement('li');
      const b = document.createElement('strong');
      b.textContent = title + ': ';
      li.append(b, text);
      wn.append(li);
    }
  }

  // ---- sha256 values of the builder come from its own config.json (never copied by hand) ----
  const cfgEls = document.querySelectorAll('[data-cfg]');
  if (cfgEls.length) {
    fetch('config.json', { cache: 'no-cache' }).then((r) => r.json()).then((cfg) => {
      cfgEls.forEach((el) => { const v = cfg[el.dataset.cfg]; if (v !== undefined) el.textContent = String(v); });
      if (R.version && cfg.version_label && cfg.version_label.indexOf(R.version) < 0)
        console.warn('Cueline site: assets/release.js says ' + R.version + ' but config.json says "' + cfg.version_label + '"');
    }).catch(() => {});
  }

  // ---- theme toggle (the choice is kept in localStorage; no cookie) ----
  const tbtn = document.getElementById('theme-toggle');
  if (tbtn) {
    const current = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    const label = () => tbtn.setAttribute('aria-label', current() === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme');
    label();
    tbtn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('cueline-theme', next); } catch (e) { /* private mode */ }
      label();
    });
  }

  // ---- phone menu ----
  const nbtn = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (nbtn && nav) {
    const set = (open) => { nav.classList.toggle('open', open); nbtn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    nbtn.addEventListener('click', () => set(!nav.classList.contains('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); nbtn.focus(); } });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  }

  // ---- "on this page": mark the section being read ----
  const toc = document.querySelector('.toc');
  if (toc && 'IntersectionObserver' in window) {
    const map = new Map();
    toc.querySelectorAll('a[href^="#"]').forEach((a) => {
      const t = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
      if (t) map.set(t, a);
    });
    let cur = null;
    const mark = (a) => {
      if (a === cur) return;
      if (cur) cur.removeAttribute('aria-current');
      cur = a;
      if (!a) return;
      a.setAttribute('aria-current', 'true');
      const row = a.closest('.toc > ul');                       // phone: keep the chip in view
      if (row && row.scrollWidth > row.clientWidth) {
        const top = a.closest('.toc > ul > li');
        row.scrollTo({ left: top.offsetLeft - 20, behavior: 'auto' });
      }
    };
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      let sec = null, leaf = null;                              // the first section / entry in the reading zone
      for (const t of map.keys()) {
        if (!seen.has(t)) continue;
        if (t.matches('.content > section')) { if (!sec) sec = t; } else if (!leaf) leaf = t;
      }
      const t = leaf || sec;
      if (!t) return;
      mark(matchMedia('(max-width: 900px)').matches ? (map.get(t.closest('.content > section')) || map.get(t)) : map.get(t));
    }, { rootMargin: '-80px 0px -65% 0px' });
    map.forEach((a, t) => io.observe(t));
  }
})();
