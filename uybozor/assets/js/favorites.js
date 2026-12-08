import { properties } from '../../data/properties.js';
import { renderHeader, renderFooter, renderPropertyCard, bindCardEvents } from './app.js';
import { theme, lang, favorites, myListings } from './storage.js';
import { t, setLang } from './i18n.js';
import { escapeHtml } from './utils.js';

theme.init();
setLang(lang.get());
renderHeader();
renderFooter();

const favIds = favorites.getAll();
const userListings = myListings.getAll();
const all = [...properties, ...userListings];
const favProps = all.filter(p => favIds.includes(p.id));

const grid = document.getElementById('favGrid');

if (favProps.length === 0) {
  grid.innerHTML = `
    <div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">💔</div>
      <h3>${t('fav.empty')}</h3>
      <p>${t('fav.emptyHint')}</p>
      <a href="catalog.html" class="btn btn-primary">${t('nav.catalog')}</a>
    </div>
  `;
} else {
  grid.innerHTML = favProps.map(p => renderPropertyCard(p)).join('');
  bindCardEvents(grid);
}