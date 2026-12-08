import { properties, getPropertyById } from '../../data/properties.js';
import { getRegionName, getDistrictName } from '../../data/regions.js';
import { formatPrice, escapeHtml } from './utils.js';
import { t } from './i18n.js';

const MAX_COMPARE = 3;
let compareList = JSON.parse(localStorage.getItem('uybozor_compare') || '[]');

export function getCompareList() {
  return compareList.map(id => getPropertyById(id)).filter(Boolean);
}

export function toggleCompare(id) {
  id = Number(id);
  const idx = compareList.indexOf(id);
  if (idx > -1) {
    compareList.splice(idx, 1);
  } else {
    if (compareList.length >= MAX_COMPARE) {
      return { ok: false, message: `Maksimum ${MAX_COMPARE} ta uy solishtirish mumkin` };
    }
    compareList.push(id);
  }
  localStorage.setItem('uybozor_compare', JSON.stringify(compareList));
  updateCompareBar();
  return { ok: true, added: idx === -1 };
}

export function clearCompare() {
  compareList = [];
  localStorage.setItem('uybozor_compare', '[]');
  updateCompareBar();
}

export function updateCompareBar() {
  let bar = document.getElementById('compareBar');
  if (compareList.length === 0) {
    if (bar) bar.remove();
    return;
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'compareBar';
    bar.className = 'compare-bar';
    document.body.appendChild(bar);
  }
  const items = getCompareList();
  bar.innerHTML = `
    <div class="compare-bar-inner">
      <span class="compare-label">Solishtirish (${items.length}/${MAX_COMPARE}):</span>
      <div class="compare-thumbs">
        ${items.map(p => `
          <div class="compare-thumb" data-id="${p.id}">
            <img src="${p.images[0]}" alt="">
            <button class="compare-remove" data-remove="${p.id}">✕</button>
          </div>
        `).join('')}
      </div>
      <div class="compare-actions">
        <button class="btn btn-secondary" id="compareClear">Tozalash</button>
        <button class="btn btn-primary" id="compareGo" ${items.length < 2 ? 'disabled' : ''}>
          Solishtirish (${items.length})
        </button>
      </div>
    </div>
  `;
  bar.querySelector('#compareClear').addEventListener('click', clearCompare);
  bar.querySelector('#compareGo').addEventListener('click', showCompareModal);
  bar.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => toggleCompare(btn.dataset.remove));
  });
}

export function showCompareModal() {
  const items = getCompareList();
  if (items.length < 2) return;

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal compare-modal">
      <div class="modal-header">
        <h3>Solishtirish</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="modal-body">
        <div class="compare-table">
          <div class="compare-row compare-row-header">
            <div class="compare-cell compare-cell-label"></div>
            ${items.map(p => `
              <div class="compare-cell">
                <img src="${p.images[0]}" alt="">
                <div class="compare-title">${escapeHtml(p.title)}</div>
              </div>
            `).join('')}
          </div>
          ${compareRow('Narx', items, p => formatPrice(p.price) + (p.type === 'rent' ? '/oy' : ''))}
          ${compareRow('Turi', items, p => p.type === 'rent' ? t('filter.rent') : t('filter.sale'))}
          ${compareRow('Kategoriya', items, p => t('option.' + p.category))}
          ${compareRow('Viloyat', items, p => getRegionName(p.regionId))}
          ${compareRow('Tuman', items, p => getDistrictName(p.regionId, p.districtId))}
          ${compareRow('Xonalar', items, p => p.rooms || '—')}
          ${compareRow('Maydon', items, p => p.area + ' m²')}
          ${compareRow('1 m² narx', items, p => p.area ? formatPrice(Math.round(p.price / p.area)) : '—')}
          ${compareRow('Qavat', items, p => p.floor ? `${p.floor}/${p.totalFloors}` : '—')}
          ${compareRow('Holati', items, p => t('option.' + (p.condition === 'new' ? 'new' : 'secondary')))}
          ${compareRow('Ta\'mir', items, p => t('option.' + p.renovation))}
          ${compareRow('Mebel', items, p => p.furniture ? t('option.yes') : t('option.no'))}
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function compareRow(label, items, fn) {
  return `
    <div class="compare-row">
      <div class="compare-cell compare-cell-label">${label}</div>
      ${items.map(p => `<div class="compare-cell">${fn(p)}</div>`).join('')}
    </div>
  `;
}