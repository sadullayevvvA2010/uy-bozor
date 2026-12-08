import { regions, getRegionName, getDistrictName } from '../../data/regions.js';
import { getPropertyById, getSimilarProperties, properties } from '../../data/properties.js';
import { renderHeader, renderFooter, renderPropertyCard, bindCardEvents } from './app.js';
import { theme, lang, favorites, user, priceChanges } from './storage.js';
import { t, setLang } from './i18n.js';
import { formatPrice, formatDate, escapeHtml, showToast, getQueryParam } from './utils.js';
import { renderMap } from './map.js';
import { estimatePrice } from './analytics.js';

theme.init();
setLang(lang.get());
renderHeader();
renderFooter();

const id = getQueryParam('id');
const p = getPropertyById(id);
const main = document.getElementById('detailMain');
const currentLang = lang.get();

if (!p) {
  main.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">😕</div><h3>E'lon topilmadi</h3><a href="catalog.html" class="btn btn-primary" style="margin-top:16px">Katalogga qaytish</a></div>`;
} else {
  priceChanges.track(p.id, p.price);
  const change = priceChanges.getChange(p.id);
  const isFav = favorites.isFav(p.id);
  const similar = getSimilarProperties(p, 4);

  // price analysis
  const similarInRegion = properties.filter(x => x.regionId === p.regionId && x.category === p.category && x.id !== p.id);
  let estimateText = '—';
  if (similarInRegion.length > 0) {
    const avg = similarInRegion.reduce((s, x) => s + x.price, 0) / similarInRegion.length;
    const diff = ((p.price - avg) / avg * 100).toFixed(1);
    estimateText = `${formatPrice(Math.round(avg))} (o'rtacha). Farq: ${diff}%`;
  }

  main.innerHTML = `
    <div>
      <div class="gallery">
        <div class="gallery-main"><img id="mainImg" src="${p.images[0]}" alt="${escapeHtml(p.title)}"></div>
        <div class="gallery-thumbs">
          ${p.images.map((src, i) => `<img src="${src}" data-thumb="${i}" class="${i===0?'active':''}">`).join('')}
        </div>
      </div>

      <h1 class="detail-title">${escapeHtml(p.title)}</h1>
      <div class="detail-location">📍 ${escapeHtml(getRegionName(p.regionId, currentLang))}, ${escapeHtml(getDistrictName(p.regionId, p.districtId, currentLang))}, ${escapeHtml(p.mahalla)} — ${escapeHtml(p.address)}</div>

      <div class="detail-price-box">
        <div class="detail-price">${formatPrice(p.price)}${p.type === 'rent' ? '<small>/oy</small>' : ''}</div>
        <div style="font-size:13px;color:var(--text-secondary);margin-top:4px">
          E'lon: ${formatDate(p.createdAt, currentLang)} · 👁 ${p.views} ko'rishlar
          ${change !== null && change !== 0 ? ` · Narx o'zgargan: ${change > 0 ? '+' : ''}${change}` : ''}
        </div>
      </div>

      <div class="detail-features">
        ${p.rooms > 0 ? `<div class="feature-item"><div class="feature-icon">🛏</div><div class="feature-label">${t('filter.rooms')}</div><div class="feature-value">${p.rooms}</div></div>` : ''}
        <div class="feature-item"><div class="feature-icon">📐</div><div class="feature-label">${t('filter.area')}</div><div class="feature-value">${p.area} m²</div></div>
        ${p.floor > 0 ? `<div class="feature-item"><div class="feature-icon">🏢</div><div class="feature-label">Qavat</div><div class="feature-value">${p.floor}/${p.totalFloors}</div></div>` : ''}
        <div class="feature-item"><div class="feature-icon">🏠</div><div class="feature-label">${t('filter.condition')}</div><div class="feature-value">${t('option.' + (p.condition === 'new' ? 'new' : 'secondary'))}</div></div>
        <div class="feature-item"><div class="feature-icon">🔨</div><div class="feature-label">${t('filter.renovation')}</div><div class="feature-value">${t('option.' + p.renovation)}</div></div>
        <div class="feature-item"><div class="feature-icon">🪑</div><div class="feature-label">${t('filter.furniture')}</div><div class="feature-value">${p.furniture ? t('option.yes') : t('option.no')}</div></div>
      </div>

      <h3 style="margin:24px 0 12px;font-size:18px" data-i18n="property.about">Tavsif</h3>
      <p class="detail-description">${escapeHtml(p.description)}</p>

      <h3 style="margin:24px 0 12px;font-size:18px">${t('property.features')}</h3>
      <div class="checkbox-row">${p.features.map(f => `<span class="chip">${escapeHtml(f)}</span>`).join('')}</div>

      <h3 style="margin:24px 0 12px;font-size:18px">${t('property.estimate')}</h3>
      <div id="estimateContent"></div>

      <h3 style="margin:24px 0 12px;font-size:18px">🗺 Xarita</h3>
      <div id="propertyMap" style="height:400px;border-radius:8px;overflow:hidden"></div>
    </div>

    <aside class="sidebar">
      <div class="seller-card">
        <div class="seller-name">${escapeHtml(p.seller.name)}</div>
        <div class="seller-role">${t('property.seller')}</div>
        <div class="seller-actions">
          <button class="btn btn-primary" id="showPhone" data-i18n="common.showPhone">${t('common.showPhone')}</button>
          <a href="https://t.me/${p.seller.telegram.replace('@','')}" target="_blank" class="btn btn-outline" data-i18n="common.contactTelegram">${t('common.contactTelegram')}</a>
          <button class="btn btn-secondary" id="toggleFav">${isFav ? '❤️ ' + t('toast.removedFav').split(' ')[0] : '🤍 ' + t('nav.favorites')}</button>
          <button class="btn btn-secondary" id="reportBtn" data-i18n="common.report">${t('common.report')}</button>
        </div>
      </div>
    </aside>
  `;

  // gallery
  document.querySelectorAll('[data-thumb]').forEach(t => {
    t.addEventListener('click', () => {
      document.getElementById('mainImg').src = t.src;
      document.querySelectorAll('[data-thumb]').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
    });
  });

  // map
  const mapEl = document.getElementById('propertyMap');
  renderMap(mapEl, {
    lat: p.location.lat,
    lng: p.location.lng,
    address: p.address,
    zoom: 15,
  });

  // phone
  document.getElementById('showPhone').addEventListener('click', () => {
    if (!user.isLoggedIn()) {
      showToast(t('toast.loginRequired'), 'info');
      return;
    }
    document.getElementById('showPhone').textContent = p.seller.phone;
    document.getElementById('showPhone').classList.add('btn-secondary');
  });

  // fav
  document.getElementById('toggleFav').addEventListener('click', () => {
    const added = favorites.toggle(p.id);
    document.getElementById('toggleFav').textContent = added ? '❤️ ' + t('toast.addedFav').split(' ')[0] : '🤍 ' + t('nav.favorites');
    showToast(added ? t('toast.addedFav') : t('toast.removedFav'), added ? 'success' : 'info');
  });

  // report
  document.getElementById('reportBtn').addEventListener('click', () => {
    showToast('Shikoyat qabul qilindi. Rahmat!', 'success');
  });

  // similar
  if (similar.length > 0) {
    const sim = document.createElement('section');
    sim.style.cssText = 'grid-column:1/-1;max-width:1280px;margin:40px auto 0;padding:0 20px';
    sim.innerHTML = `<h3 style="margin-bottom:16px;font-size:22px">${t('property.similar')}</h3><div class="cards-grid" id="similarGrid"></div>`;
    document.querySelector('main').after(sim);
    document.getElementById('similarGrid').innerHTML = similar.map(x => renderPropertyCard(x)).join('');
    bindCardEvents(document.getElementById('similarGrid'));
  }

  const estimateContent = document.getElementById('estimateContent');
  const est = estimatePrice(p);
  if (est) {
    const estColor = est.diff > 10 ? '#92400e' : est.diff < -10 ? '#065f46' : '#3730a3';
    const estBg = est.diff > 10 ? '#fef3c7' : est.diff < -10 ? '#d1fae5' : '#e0e7ff';
    estimateContent.innerHTML = `
      <div style="padding:16px;background:var(--bg-secondary);border-radius:8px">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:12px">
          <div><div style="font-size:12px;color:var(--text-secondary)">E'lon narxi</div><div style="font-size:20px;font-weight:800">${formatPrice(p.price)}</div></div>
          <div><div style="font-size:12px;color:var(--text-secondary)">Taxminiy bozor narxi</div><div style="font-size:20px;font-weight:800;color:var(--accent)">${formatPrice(est.estimate)}</div></div>
        </div>
        <div style="padding:8px;background:${estBg};border-radius:6px;text-align:center;font-size:13px;font-weight:600;color:${estColor}">
          ${est.message} (${est.diff > 0 ? '+' : ''}${est.diff}%)
        </div>
        <div style="margin-top:12px;font-size:12px;color:var(--text-secondary)">📊 ${est.basedOn} ta o'xshash e'lon asosida · 1 m² o'rtacha: ${formatPrice(est.avgPricePerSqm)}</div>
      </div>`;
  } else {
    estimateContent.innerHTML = '<div style="padding:16px;background:var(--bg-secondary);border-radius:8px;font-size:14px">Tahlil uchun yetarli o\'xshash e\'lon topilmadi.</div>';
  }

  renderMap('propertyMap', [p], currentLang).catch(() => {
    document.getElementById('propertyMap').innerHTML = 'Xaritani yuklab bo\'lmadi.';
  });

  const sellerActions = document.querySelector('.seller-actions');
  sellerActions.insertAdjacentHTML('afterbegin', `
    <label class="compare-checkbox" style="justify-content:center;padding:8px">
      <input type="checkbox" id="compareCheck" ${getCompareList().some(item => item.id === p.id) ? 'checked' : ''}> Solishtirishga qo'shish
    </label>`);
  document.getElementById('compareCheck').addEventListener('change', e => {
    const res = toggleCompare(p.id);
    if (!res.ok) {
      showToast(res.message, 'error');
      e.target.checked = false;
    } else {
      showToast(res.added ? 'Solishtirishga qo\'shildi' : 'Olib tashlandi', 'success');
    }
  });
  updateCompareBar();
}