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
          <button class="rvm-icon-btn" type="button" data-rvm-theme aria-label="تغییر تم" title="تغییر تم"><i class="fas fa-moon" aria-hidden="true"></i></button>
          <button class="rvm-icon-btn" type="button" data-rvm-open aria-label="باز کردن منو" aria-controls="rvmGlobalMenu" aria-expanded="false"><i class="fas fa-bars" aria-hidden="true"></i></button>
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
      <div class="rvm-menu-heading"><strong>منوی RemoteVM</strong><button class="rvm-menu-close" type="button" data-rvm-close aria-label="بستن منو"><i class="fas fa-times" aria-hidden="true"></i></button></div>
      <ul>
        <li><a href="https://remotevm.ir/"><i class="fas fa-home"></i>خانه</a></li>
        <li><a href="https://remotevm.ir/remotevm-tut.html"><i class="fas fa-book"></i>راهنما</a></li>
        <li><a href="https://call.remotevm.ir"><i class="fas fa-video"></i>تماس تصویری</a></li>
        <li><a href="https://about.remotevm.ir"><i class="fas fa-info-circle"></i>درباره ما</a></li>
        <li><a href="https://room.remotevm.ir"><i class="fas fa-users-cog"></i>پنل حرفه‌ای</a></li>
        <li><a href="https://seccam.remotevm.ir"><i class="fas fa-eye"></i>Security Cam</a></li>
        <li><a href="https://class.remotevm.ir"><i class="fas fa-chalkboard-teacher"></i>ساخت کلاس آنلاین</a></li>
        <li><a href="https://linkgen.remotevm.ir/"><i class="fas fa-sliders"></i>مولد لینک</a></li>
        <li><a href="https://remotevm.ir/product"><i class="fas fa-box-open"></i>محصولات</a></li>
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