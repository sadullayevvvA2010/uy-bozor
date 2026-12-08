import { regions } from '../../data/regions.js';
import { properties } from '../../data/properties.js';
import { renderHeader, renderFooter, renderPropertyCard, bindCardEvents } from './app.js';
import { theme, lang } from './storage.js';
import { t, setLang, applyTranslations } from './i18n.js';
import { escapeHtml, getQueryParam, setQueryParams, debounce } from './utils.js';

theme.init();
setLang(lang.get());
renderHeader();
renderFooter();

const filtersEl = document.getElementById('filters');
const gridEl = document.getElementById('catalogGrid');
const countEl = document.getElementById('resultCount');
const sortEl = document.getElementById('sortSelect');

// State from URL
const state = {
  type: getQueryParam('type') || '',
  category: getQueryParam('category') || '',
  region: getQueryParam('region') || '',
  district: getQueryParam('district') || '',
  mahalla: getQueryParam('mahalla') || '',
  address: getQueryParam('address') || '',
  priceMin: getQueryParam('priceMin') || '',
  priceMax: getQueryParam('priceMax') || '',
  rooms: getQueryParam('rooms') || '',
  areaMin: getQueryParam('areaMin') || '',
  areaMax: getQueryParam('areaMax') || '',
  condition: getQueryParam('condition') || '',
  renovation: getQueryParam('renovation') || '',
  furniture: getQueryParam('furniture') || '',
  sort: getQueryParam('sort') || 'new'
};

function renderFilters() {
  const currentLang = lang.get();
  const regionObj = regions.find(r => r.id === state.region);
  const districts = regionObj ? regionObj.districts : [];
  const districtObj = districts.find(d => d.id === state.district);
  const mahallas = districtObj ? districtObj.mahallas : [];

  filtersEl.innerHTML = `
    <div class="filter-group">
      <h4 data-i18n="filter.type">E'lon turi</h4>
      <select data-filter="type">
        <option value="">${t('filter.allRegions') === 'Barcha viloyatlar' ? 'Barchasi' : 'All'}</option>
        <option value="sale" ${state.type === 'sale' ? 'selected' : ''}>${t('filter.sale')}</option>
        <option value="rent" ${state.type === 'rent' ? 'selected' : ''}>${t('filter.rent')}</option>
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.category">Uy turi</h4>
      <select data-filter="category">
        <option value="">Barchasi</option>
        <option value="apartment" ${state.category === 'apartment' ? 'selected' : ''}>${t('option.apartment')}</option>
        <option value="house" ${state.category === 'house' ? 'selected' : ''}>${t('option.house')}</option>
        <option value="cottage" ${state.category === 'cottage' ? 'selected' : ''}>${t('option.cottage')}</option>
        <option value="land" ${state.category === 'land' ? 'selected' : ''}>${t('option.land')}</option>
        <option value="newBuilding" ${state.category === 'newBuilding' ? 'selected' : ''}>${t('option.newBuilding')}</option>
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.region">Viloyat</h4>
      <select data-filter="region">
        <option value="">${t('filter.allRegions')}</option>
        ${regions.map(r => `<option value="${r.id}" ${state.region === r.id ? 'selected' : ''}>${escapeHtml(r.name[currentLang])}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.district">Tuman</h4>
      <select data-filter="district" ${!districts.length ? 'disabled' : ''}>
        <option value="">${t('filter.allDistricts')}</option>
        ${districts.map(d => `<option value="${d.id}" ${state.district === d.id ? 'selected' : ''}>${escapeHtml(d.name[currentLang])}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.mahalla">Mahalla</h4>
      <select data-filter="mahalla" ${!mahallas.length ? 'disabled' : ''}>
        <option value="">${t('filter.allMahallas')}</option>
        ${mahallas.map(m => `<option value="${m}" ${state.mahalla === m ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.address">Manzil</h4>
      <input type="text" data-filter="address" placeholder="${t('filter.address')}" value="${escapeHtml(state.address)}">
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.price">Narx</h4>
      <div class="range-row">
        <input type="number" data-filter="priceMin" placeholder="${t('filter.min')}" value="${state.priceMin}">
        <input type="number" data-filter="priceMax" placeholder="${t('filter.max')}" value="${state.priceMax}">
      </div>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.rooms">Xonalar</h4>
      <div class="checkbox-row">
        ${[1,2,3,4,'5+'].map(r => `
          <div class="chip ${String(state.rooms) === String(r) ? 'active' : ''}" data-rooms="${r}">${r}</div>
        `).join('')}
      </div>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.area">Maydon (m²)</h4>
      <div class="range-row">
        <input type="number" data-filter="areaMin" placeholder="${t('filter.min')}" value="${state.areaMin}">
        <input type="number" data-filter="areaMax" placeholder="${t('filter.max')}" value="${state.areaMax}">
      </div>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.condition">Uy holati</h4>
      <select data-filter="condition">
        <option value="">Barchasi</option>
        <option value="new" ${state.condition === 'new' ? 'selected' : ''}>${t('option.new')}</option>
        <option value="secondary" ${state.condition === 'secondary' ? 'selected' : ''}>${t('option.secondary')}</option>
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.renovation">Ta'mir</h4>
      <select data-filter="renovation">
        <option value="">Barchasi</option>
        <option value="euro" ${state.renovation === 'euro' ? 'selected' : ''}>${t('option.euro')}</option>
        <option value="cosmetic" ${state.renovation === 'cosmetic' ? 'selected' : ''}>${t('option.cosmetic')}</option>
        <option value="none" ${state.renovation === 'none' ? 'selected' : ''}>${t('option.none')}</option>
      </select>
    </div>

    <div class="filter-group">
      <h4 data-i18n="filter.furniture">Mebel</h4>
      <select data-filter="furniture">
        <option value="">Barchasi</option>
        <option value="1" ${state.furniture === '1' ? 'selected' : ''}>${t('option.yes')}</option>
        <option value="0" ${state.furniture === '0' ? 'selected' : ''}>${t('option.no')}</option>
      </select>
    </div>

    <button class="btn btn-secondary" id="clearFilters" style="width:100%;justify-content:center" data-i18n="filter.clear">Filtrlarni tozalash</button>
  `;

  // bind
  filtersEl.querySelectorAll('[data-filter]').forEach(el => {
    const key = el.dataset.filter;
    const evt = el.tagName === 'INPUT' ? 'input' : 'change';
    el.addEventListener(evt, debounce(e => {
      state[key] = e.target.value;
      if (key === 'region') { state.district = ''; state.mahalla = ''; renderFilters(); }
      if (key === 'district') { state.mahalla = ''; renderFilters(); }
      applyFilters();
    }, 200));
  });

  filtersEl.querySelectorAll('[data-rooms]').forEach(chip => {
    chip.addEventListener('click', () => {
      const v = chip.dataset.rooms;
      state.rooms = state.rooms === v ? '' : v;
      renderFilters();
      applyFilters();
    });
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    Object.keys(state).forEach(k => { if (k !== 'sort') state[k] = ''; });
    renderFilters();
    applyFilters();
  });

  applyTranslations();
}

function applyFilters() {
  let list = [...properties];

  if (state.type) list = list.filter(p => p.type === state.type);
  if (state.category) list = list.filter(p => p.category === state.category);
  if (state.region) list = list.filter(p => p.regionId === state.region);
  if (state.district) list = list.filter(p => p.districtId === state.district);
  if (state.mahalla) list = list.filter(p => p.mahalla === state.mahalla);
  if (state.address) {
    const q = state.address.toLowerCase();
    list = list.filter(p => p.address.toLowerCase().includes(q));
  }
  if (state.priceMin) list = list.filter(p => p.price >= Number(state.priceMin));
  if (state.priceMax) list = list.filter(p => p.price <= Number(state.priceMax));
  if (state.rooms) {
    if (state.rooms === '5+') list = list.filter(p => p.rooms >= 5);
    else list = list.filter(p => p.rooms === Number(state.rooms));
  }
  if (state.areaMin) list = list.filter(p => p.area >= Number(state.areaMin));
  if (state.areaMax) list = list.filter(p => p.area <= Number(state.areaMax));
  if (state.condition) list = list.filter(p => p.condition === state.condition);
  if (state.renovation) list = list.filter(p => p.renovation === state.renovation);
  if (state.furniture) list = list.filter(p => p.furniture === (state.furniture === '1'));

  // sort
  if (state.sort === 'new') list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  else if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (state.sort === 'area') list.sort((a, b) => b.area - a.area);

  countEl.textContent = list.length;

  if (list.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🔍</div>
        <h3 data-i18n="catalog.empty">${t('catalog.empty')}</h3>
        <p data-i18n="catalog.emptyHint">${t('catalog.emptyHint')}</p>
      </div>
    `;
  } else {
    gridEl.innerHTML = list.map(p => renderPropertyCard(p)).join('');
    bindCardEvents(gridEl);
  }

  // update URL
  setQueryParams(state);
}

sortEl.value = state.sort;
sortEl.addEventListener('change', e => {
  state.sort = e.target.value;
  applyFilters();
});

renderFilters();
applyFilters();