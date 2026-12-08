// Leaflet xaritasi — CDN orqali
export function loadLeaflet() {
  return new Promise((resolve, reject) => {
    if (window.L) return resolve(window.L);
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => resolve(window.L);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Viloyat markazlari (taxminiy koordinatalar)
const REGION_COORDS = {
  'toshkent-city': [41.2995, 69.2401],
  'toshkent-region': [41.0, 69.5],
  'andijon': [40.7833, 72.3333],
  'buxoro': [39.7667, 64.4167],
  'fargona': [40.3833, 71.7833],
  'jizzax': [40.1167, 67.8333],
  'xorazm': [41.55, 60.6333],
  'namangan': [41.0, 71.6667],
  'navoiy': [40.1, 65.3667],
  'qashqadaryo': [38.8667, 65.8],
  'qoraqalpog\'iston': [42.4667, 59.6],
  'samarqand': [39.65, 66.9667],
  'sirdaryo': [40.4833, 68.7833],
  'surxondaryo': [37.2333, 67.2833]
};

export async function renderMap(containerId, properties, lang = 'uz') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const L = await loadLeaflet();

  const map = L.map(containerId, {
    center: [41.3, 64.5],
    zoom: 6,
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  // Viloyat bo'yicha guruhlash
  const byRegion = {};
  properties.forEach(p => {
    if (!byRegion[p.regionId]) byRegion[p.regionId] = [];
    byRegion[p.regionId].push(p);
  });

  // Markerlar
  Object.entries(byRegion).forEach(([regionId, props]) => {
    const coords = REGION_COORDS[regionId];
    if (!coords) return;
    const jitter = 0.3;
    props.forEach(p => {
      const lat = coords[0] + (Math.random() - 0.5) * jitter;
      const lng = coords[1] + (Math.random() - 0.5) * jitter;
      const color = p.type === 'rent' ? '#3b82f6' : '#10b981';

      const marker = L.circleMarker([lat, lng], {
        radius: 10,
        fillColor: color,
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(map);

      const priceText = p.currency === 'USD'
        ? `$${p.price.toLocaleString()}`
        : `${p.price.toLocaleString()} so'm`;

      marker.bindPopup(`
        <div style="min-width:200px">
          <img src="${p.images[0]}" style="width:100%;height:100px;object-fit:cover;border-radius:6px;margin-bottom:8px">
          <div style="font-weight:700;font-size:14px;margin-bottom:4px">${escapeHtml(p.title)}</div>
          <div style="color:#10b981;font-weight:700;margin-bottom:6px">${priceText}${p.type === 'rent' ? '/oy' : ''}</div>
          <a href="property.html?id=${p.id}" style="display:block;text-align:center;padding:8px;background:#10b981;color:white;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600">Batafsil →</a>
        </div>
      `);
    });
  });

  setTimeout(() => map.invalidateSize(), 100);
  return map;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}