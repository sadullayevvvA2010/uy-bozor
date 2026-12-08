// Mobil navigatsiya
export function initMobileNav() {
  const header = document.querySelector('.header-inner');
  if (!header) return;

  // Hamburger tugma qo'shish
  const burger = document.createElement('button');
  burger.className = 'burger-btn';
  burger.innerHTML = '☰';
  burger.setAttribute('aria-label', 'Menu');
  header.insertBefore(burger, header.querySelector('.header-actions'));

  // Mobil menyu
  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.innerHTML = `
    <div class="mobile-menu-header">
      <span class="logo">UY<span style="color:var(--accent)">BOZOR</span></span>
      <button class="mobile-close">✕</button>
    </div>
    <nav class="mobile-nav">
      <a href="${getRoot()}index.html">🏠 <span data-i18n="nav.home">Bosh sahifa</span></a>
      <a href="${getRoot()}pages/catalog.html">🏘 <span data-i18n="nav.catalog">Uylar</span></a>
      <a href="${getRoot()}pages/add-listing.html">➕ <span data-i18n="nav.addListing">E'lon joylashtirish</span></a>
      <a href="${getRoot()}pages/favorites.html">❤️ <span data-i18n="nav.favorites">Sevimlilar</span></a>
      <a href="${getRoot()}pages/profile.html">👤 <span data-i18n="nav.profile">Profil</span></a>
      <a href="${getRoot()}pages/contact.html">📞 <span data-i18n="nav.contact">Aloqa</span></a>
    </nav>
  `;
  document.body.appendChild(menu);

  burger.addEventListener('click', () => menu.classList.add('open'));
  menu.querySelector('.mobile-close').addEventListener('click', () => menu.classList.remove('open'));
  menu.addEventListener('click', e => {
    if (e.target === menu) menu.classList.remove('open');
  });
}

function getRoot() {
  return location.pathname.includes('/pages/') ? '../' : './';
}