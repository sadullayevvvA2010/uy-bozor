import { regions, getRegionName, getDistrictName } from '../../data/regions.js';
import { properties, getNewListings, getFeaturedListings } from '../../data/properties.js';
import { theme, lang, favorites, user, storage } from './storage.js';
import { t, setLang, applyTranslations } from './i18n.js';
import { formatPrice, escapeHtml, showToast, getQueryParam } from './utils.js';
import { initMobileNav } from './mobile-nav.js';

// === Header & Footer render ===
function renderHeader() {
  const h = document.getElementById('header');
  if (!h) return;
  const loggedIn = user.isLoggedIn();
  const favCount = favorites.count();

  h.innerHTML = `
    <header class="header">
      <div class="header-inner">
        <a href="${getRoot()}index.html" class="logo">UY<span>BOZOR</span></a>
        <nav class="nav">
          <a href="${getRoot()}index.html" data-i18n="nav.home">Bosh sahifa</a>
          <a href="${getRoot()}pages/catalog.html" data-i18n="nav.catalog">Uylar</a>
          <a href="${getRoot()}pages/add-listing.html" data-i18n="nav.addListing">E'lon joylashtirish</a>
          <a href="${getRoot()}pages/contact.html" data-i18n="nav.contact">Aloqa</a>
        </nav>
        <div class="header-actions">
          <select class="lang-select" id="langSwitch">
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <button class="icon-btn" id="themeToggle" title="Theme">🌙</button>
          <a href="${getRoot()}pages/favorites.html" class="icon-btn" title="Favorites" style="position:relative">
            ❤️
            ${favCount > 0 ? `<span style="position:absolute;top:-4px;right:-4px;background:var(--accent);color:white;font-size:10px;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700">${favCount}</span>` : ''}
          </a>
          ${loggedIn
            ? `<a href="${getRoot()}pages/profile.html" class="icon-btn" title="Profile">👤</a>
               <button class="btn btn-secondary" id="logoutBtn" data-i18n="nav.logout">Chiqish</button>`
            : `<a href="${getRoot()}pages/auth.html" class="btn btn-primary" data-i18n="nav.login">Kirish</a>`
          }
        </div>
      </div>
    </header>
  `;

  // lang
  const langSel = document.getElementById('langSwitch');
  langSel.value = lang.get();
  langSel.addEventListener('change', e => {
    lang.set(e.target.value);
    setLang(e.target.value);
    applyTranslations();
    location.reload();
  });

  // theme
  const tt = document.getElementById('themeToggle');
  tt.textContent = theme.get() === 'dark' ? '☀️' : '🌙';
  tt.addEventListener('click', () => {
    const next = theme.toggle();
    tt.textContent = next === 'dark' ? '☀️' : '🌙';
  });

  // logout
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    user.clear();
    location.reload();
  });

  // active nav
  const path = location.pathname;
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') && path.includes(a.getAttribute('href').split('/').pop())) {
      a.classList.add('active');
    }
  });

  initMobileNav();

  applyTranslations();
}

function renderFooter() {
  const f = document.getElementById('footer');
  if (!f) return;
  f.innerHTML = `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-col">
          <h4>UYBOZOR</h4>
          <p>O'zbekistondagi eng zamonaviy uy-joy platformasi</p>
        </div>
        <div class="footer-col">
          <h4>Navigatsiya</h4>
          <a href="${getRoot()}index.html" data-i18n="nav.home">Bosh sahifa</a>
          <a href="${getRoot()}pages/catalog.html" data-i18n="nav.catalog">Uylar</a>
          <a href="${getRoot()}pages/add-listing.html" data-i18n="nav.addListing">E'lon joylashtirish</a>
        </div>
        <div class="footer-col">
          <h4>Yordam</h4>
          <a href="${getRoot()}pages/contact.html" data-i18n="nav.contact">Aloqa</a>
          <a href="${getRoot()}pages/favorites.html" data-i18n="nav.favorites">Sevimlilar</a>
          <a href="${getRoot()}pages/auth.html" data-i18n="nav.login">Kirish</a>
        </div>
        <div class="footer-col">
          <h4>Aloqa</h4>
          <p>📞 +998 71 200 00 00</p>
          <p>✉️ info@uybozor.uz</p>
          <p>📍 Toshkent, O'zbekiston</p>
        </div>
      </div>
      <div class="footer-bottom">
        © ${new Date().getFullYear()} UYBOZOR. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  `;
  applyTranslations();
}

function getRoot() {
  return location.pathname.includes('/pages/') ? '../' : './';
}

// === Property card renderer ===
export function renderPropertyCard(p, langCode = lang.get()) {
  const isFav = favorites.isFav(p.id);
  return `
    <div class="property-card" data-id="${p.id}">
      <div class="property-image">
        <img src="${p.images[0]}" alt="${escapeHtml(p.title)}" loading="lazy">
        <span class="badge ${p.type === 'rent' ? 'rent' : ''}">
          ${p.type === 'rent' ? t('filter.rent') : t('filter.sale')}
        </span>
        ${p.verified ? `<span class="badge verified">✓</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${p.id}" title="Favorite">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="property-body">
        <div class="property-price">${formatPrice(p.price)}${p.type === 'rent' ? '<small>/oy</small>' : ''}</div>
        <h3 class="property-title">${escapeHtml(p.title)}</h3>
        <div class="property-location">📍 ${escapeHtml(getRegionName(p.regionId, langCode))}, ${escapeHtml(getDistrictName(p.regionId, p.districtId, langCode))}</div>
        <div class="property-meta">
          ${p.rooms > 0 ? `<span>🛏 ${p.rooms} xona</span>` : ''}
          <span>📐 ${p.area} m²</span>
          ${p.floor > 0 ? `<span>🏢 ${p.floor}/${p.totalFloors}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll('.property-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('[data-fav]')) return;
      const id = card.dataset.id;
      location.href = `${getRoot()}pages/property.html?id=${id}`;
    });
  });
  container.querySelectorAll('[data-fav]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = btn.dataset.fav;
      const added = favorites.toggle(id);
      btn.classList.toggle('active', added);
      btn.textContent = added ? '❤️' : '🤍';
      showToast(added ? t('toast.addedFav') : t('toast.removedFav'), added ? 'success' : 'info');
    });
  });
}

// === Home page ===
export function initHome() {
  theme.init();
  setLang(lang.get());
  renderHeader();
  renderFooter();

  // Hero region select
  const heroRegion = document.getElementById('heroRegion');
  heroRegion.innerHTML = `<option value="">${t('filter.allRegions')}</option>` +
    regions.map(r => `<option value="${r.id}">${escapeHtml(r.name[lang.get()])}</option>`).join('');

  const heroDistrict = document.getElementById('heroDistrict');
  heroRegion.addEventListener('change', () => {
    const r = regions.find(x => x.id === heroRegion.value);
    if (!r) {
      heroDistrict.innerHTML = `<option value="">${t('filter.allDistricts')}</option>`;
      return;
    }
    heroDistrict.innerHTML = `<option value="">${t('filter.allDistricts')}</option>` +
      r.districts.map(d => `<option value="${d.id}">${escapeHtml(d.name[lang.get()])}</option>`).join('');
  });

  document.getElementById('heroSearchBtn').addEventListener('click', () => {
    const params = new URLSearchParams();
    if (document.getElementById('heroType').value) params.set('type', document.getElementById('heroType').value);
    if (heroRegion.value) params.set('region', heroRegion.value);
    if (heroDistrict.value) params.set('district', heroDistrict.value);
    location.href = `pages/catalog.html?${params.toString()}`;
  });

  // Popular regions
  const pop = document.getElementById('popularRegions');
  const popRegions = regions.slice(0, 8);
  pop.innerHTML = popRegions.map(r => {
    const count = properties.filter(p => p.regionId === r.id).length;
    return `
      <div class="region-card" data-region="${r.id}">
        <div class="region-icon">🏙️</div>
        <h3>${escapeHtml(r.name[lang.get()])}</h3>
        <p>${count} e'lon</p>
      </div>
    `;
  }).join('');
  pop.querySelectorAll('.region-card').forEach(c => {
    c.addEventListener('click', () => {
      location.href = `pages/catalog.html?region=${c.dataset.region}`;
    });
  });

  // New listings
  const nl = document.getElementById('newListings');
  nl.innerHTML = getNewListings(6).map(p => renderPropertyCard(p)).join('');
  bindCardEvents(nl);

  // Featured
  const fl = document.getElementById('featuredListings');
  fl.innerHTML = getFeaturedListings(6).map(p => renderPropertyCard(p)).join('');
  bindCardEvents(fl);

  document.getElementById('statTotal').textContent = properties.length;
}

export { renderHeader, renderFooter, bindCardEvents, getRoot };