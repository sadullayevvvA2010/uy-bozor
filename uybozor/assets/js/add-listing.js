import { regions } from '../../data/regions.js';
import { renderHeader, renderFooter } from './app.js';
import { theme, lang, myListings } from './storage.js';
import { t, setLang, applyTranslations } from './i18n.js';
import { escapeHtml, showToast } from './utils.js';

theme.init();
setLang(lang.get());
renderHeader();
renderFooter();

const form = document.getElementById('listingForm');
const regionSel = document.getElementById('regionSelect');
const districtSel = document.getElementById('districtSelect');
const mahallaSel = document.getElementById('mahallaSelect');
const currentLang = lang.get();

regionSel.innerHTML = `<option value="">Tanlang</option>` +
  regions.map(r => `<option value="${r.id}">${escapeHtml(r.name[currentLang])}</option>`).join('');

regionSel.addEventListener('change', () => {
  const r = regions.find(x => x.id === regionSel.value);
  if (!r) {
    districtSel.innerHTML = `<option value="">Tanlang</option>`;
    mahallaSel.innerHTML = `<option value="">Tanlang</option>`;
    return;
  }
  districtSel.innerHTML = `<option value="">Tanlang</option>` +
    r.districts.map(d => `<option value="${d.id}">${escapeHtml(d.name[currentLang])}</option>`).join('');
  mahallaSel.innerHTML = `<option value="">Tanlang</option>`;
});

districtSel.addEventListener('change', () => {
  const r = regions.find(x => x.id === regionSel.value);
  const d = r?.districts.find(x => x.id === districtSel.value);
  if (!d) {
    mahallaSel.innerHTML = `<option value="">Tanlang</option>`;
    return;
  }
  mahallaSel.innerHTML = `<option value="">Tanlang</option>` +
    d.mahallas.map(m => `<option value="${m}">${escapeHtml(m)}</option>`).join('');
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(form);
  const data = Object.fromEntries(fd);

  // validation
  let valid = true;
  form.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));
  if (!data.title || data.title.length < 5) {
    form.querySelector('[data-error="title"]').textContent = "Kamida 5 belgi kiriting";
    form.querySelector('[data-error="title"]').classList.add('show');
    valid = false;
  }
  if (!data.price || Number(data.price) <= 0) {
    form.querySelector('[data-error="price"]').textContent = "Narx noto'g'ri";
    form.querySelector('[data-error="price"]').classList.add('show');
    valid = false;
  }
  if (!valid) return;

  const images = data.images
    ? data.images.split(',').map(s => s.trim()).filter(Boolean)
    : [`https://picsum.photos/seed/${Date.now()}/800/600`];

  const listing = {
    title: data.title,
    description: data.description || '',
    type: data.type,
    category: data.category,
    price: Number(data.price),
    currency: data.currency,
    regionId: data.regionId,
    districtId: data.districtId,
    mahalla: data.mahalla || '',
    address: data.address,
    rooms: Number(data.rooms) || 0,
    area: Number(data.area),
    floor: Number(data.floor) || 0,
    totalFloors: Number(data.totalFloors) || 0,
    condition: data.condition,
    renovation: data.renovation,
    furniture: data.furniture === '1',
    features: [],
    images,
    seller: { name: data.sellerName, phone: data.sellerPhone, telegram: '' },
    isFeatured: false,
    createdAt: new Date().toISOString().split('T')[0],
    views: 0,
    verified: false,
    isUserListing: true
  };

  myListings.add(listing);
  showToast(t('add.success'), 'success');
  setTimeout(() => location.href = 'profile.html', 1200);
});

applyTranslations();