/* Shared RemoteVM navigation behavior */
(() => {
  const init = () => {
    if (document.querySelector('.rvm-global-header')) return;
    document.body.classList.add('rvm-nav-enabled');
    const header = document.createElement('header');
    header.className = 'rvm-global-header';
    header.innerHTML = `
      <div class="rvm-header-inner">
        <a class="rvm-brand" href="https://remotevm.ir/" aria-label="RemoteVM - صفحه اصلی">
          <img src="${location.pathname.includes('/product/') || location.pathname.includes('/remotevm-tut/') ? '../favicon.png' : 'favicon.png'}" alt="" />
          <span class="rvm-brand-name">R.V.M</span>
        </a>
        <div class="rvm-header-actions">
          <button class="rvm-icon-btn" type="button" data-rvm-theme aria-label="تغییر تم" title="تغییر تم"><svg class="rvm-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z"/></svg></button>
          <button class="rvm-icon-btn" type="button" data-rvm-open aria-label="باز کردن منو" aria-controls="rvmGlobalMenu" aria-expanded="false"><svg class="rvm-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
        </div>
      </div>`;
    const overlay = document.createElement('div');
    overlay.className = 'rvm-global-overlay';
    overlay.setAttribute('aria-hidden','true');
    const menu = document.createElement('nav');
    menu.id = 'rvmGlobalMenu';
    menu.className = 'rvm-global-menu';
    menu.setAttribute('aria-label','منوی اصلی');
    menu.setAttribute('aria-hidden','true');
    menu.innerHTML = `
      <div class="rvm-menu-heading"><strong>منوی RemoteVM</strong><button class="rvm-menu-close" type="button" data-rvm-close aria-label="بستن منو"><svg class="rvm-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
      <ul>
        <li><a href="https://remotevm.ir/"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>خانه</a></li>
        <li><a href="https://remotevm.ir/remotevm-tut.html"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 6h13M8 8h8"/></svg>راهنما</a></li>
        <li><a href="https://call.remotevm.ir"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>تماس تصویری</a></li>
        <li><a href="https://about.remotevm.ir"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>درباره ما</a></li>
        <li><a href="https://room.remotevm.ir"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0m3-10v6m-3-3h6"/></svg>پنل حرفه‌ای</a></li>
        <li><a href="https://seccam.remotevm.ir"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>Security Cam</a></li>
        <li><a href="https://class.remotevm.ir"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M12 17v4m-4 0h8M8 9h8m-8 4h5"/></svg>ساخت کلاس آنلاین</a></li>
        <li><a href="https://linkgen.remotevm.ir/"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="18" r="2"/></svg>مولد لینک</a></li>
        <li><a href="https://remotevm.ir/product"><svg class="rvm-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 9-5 9 5v10l-9 4-9-4V8Z"/><path d="m3 8 9 5 9-5M12 13v9m-4-17 9 5"/></svg>محصولات</a></li>
      </ul>`;
    document.body.insertBefore(menu, document.body.firstChild);
    document.body.insertBefore(overlay, document.body.firstChild);
    document.body.insertBefore(header, document.body.firstChild);
    const openBtn = header.querySelector('[data-rvm-open]');
    const closeBtn = menu.querySelector('[data-rvm-close]');
    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      overlay.classList.toggle('is-open', open);
      openBtn.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      overlay.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) closeBtn.focus(); else openBtn.focus();
    };
    openBtn.addEventListener('click', () => setOpen(true));
    closeBtn.addEventListener('click', () => setOpen(false));
    overlay.addEventListener('click', () => setOpen(false));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false); });
    const themeBtn = header.querySelector('[data-rvm-theme]');
    const applyTheme = light => {
      document.body.classList.toggle('light-mode', light);
      themeBtn.innerHTML = light ? '<svg class="rvm-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>' : '<svg class="rvm-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z"/></svg>';
      themeBtn.setAttribute('aria-label', light ? 'فعال‌سازی حالت تاریک' : 'فعال‌سازی حالت روشن');
    };
    let saved = null;
    try { saved = localStorage.getItem('rvm-global-theme'); } catch (_) {}
    applyTheme(saved === 'light' || (saved === null && document.body.classList.contains('light-mode')));
    themeBtn.addEventListener('click', () => {
      const light = !document.body.classList.contains('light-mode');
      applyTheme(light);
      try { localStorage.setItem('rvm-global-theme', light ? 'light' : 'dark'); } catch (_) {}
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();