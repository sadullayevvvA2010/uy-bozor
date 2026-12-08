import { renderHeader, renderFooter, renderPropertyCard, bindCardEvents } from './app.js';
import { theme, lang, user, myListings, favorites } from './storage.js';
import { t, setLang } from './i18n.js';
import { escapeHtml, showToast } from './utils.js';

theme.init();
setLang(lang.get());
renderHeader();
renderFooter();

const main = document.getElementById('profileMain');
const u = user.get();

if (!u) {
  main.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">🔒</div>
      <h3>Tizimga kiring</h3>
      <p>Profilni ko'rish uchun avval kiring</p>
      <a href="auth.html" class="btn btn-primary">${t('nav.login')}</a>
    </div>
  `;
} else {
  const my = myListings.getAll();
  main.innerHTML = `
    <h1 class="section-title">${t('profile.title')}</h1>
    <div class="form-card" style="margin-bottom:24px">
      <div style="font-size:18px;font-weight:700;margin-bottom:4px">${escapeHtml(u.name)}</div>
      <div style="color:var(--text-secondary)">📞 ${escapeHtml(u.phone)}</div>
      <div style="color:var(--text-secondary);margin-top:8px">Sevimlilar: ${favorites.count()} · E'lonlar: ${my.length}</div>
    </div>

    <h3 style="margin-bottom:16px;font-size:20px">${t('profile.myListings')}</h3>
    <div class="cards-grid" id="myGrid"></div>
  `;

  const grid = document.getElementById('myGrid');
  if (my.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">📭</div>
        <h3>${t('profile.noListings')}</h3>
        <a href="add-listing.html" class="btn btn-primary">${t('nav.addListing')}</a>
      </div>
    `;
  } else {
    grid.innerHTML = my.map(p => renderPropertyCard(p)).join('');
    bindCardEvents(grid);
  }
}