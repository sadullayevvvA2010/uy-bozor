import { properties } from '../../data/properties.js';
import { getRegionName, getDistrictName } from '../../data/regions.js';

// Hudud bo'yicha o'rtacha narx
export function getAveragePrice(regionId, category, type = 'sale') {
  const filtered = properties.filter(p =>
    p.regionId === regionId &&
    p.category === category &&
    p.type === type
  );
  if (filtered.length === 0) return null;
  const sum = filtered.reduce((s, p) => s + p.price, 0);
  return Math.round(sum / filtered.length);
}

// 1 m² o'rtacha narx
export function getPricePerSqm(regionId, category, type = 'sale') {
  const filtered = properties.filter(p =>
    p.regionId === regionId &&
    p.category === category &&
    p.type === type &&
    p.area > 0
  );
  if (filtered.length === 0) return null;
  const sum = filtered.reduce((s, p) => s + p.price / p.area, 0);
  return Math.round(sum / filtered.length * 100) / 100;
}

// Narxni baholash — berilgan uy uchun
export function estimatePrice(property) {
  const similar = properties.filter(p =>
    p.id !== property.id &&
    p.regionId === property.regionId &&
    p.category === property.category &&
    p.type === property.type
  );

  if (similar.length === 0) return null;

  const avgPricePerSqm = similar.reduce((s, p) => s + p.price / p.area, 0) / similar.length;
  const estimate = Math.round(avgPricePerSqm * property.area);
  const diff = ((property.price - estimate) / estimate * 100).toFixed(1);

  return {
    estimate,
    avgPricePerSqm: Math.round(avgPricePerSqm * 100) / 100,
    diff: Number(diff),
    basedOn: similar.length,
    isDemo: true,
    message: diff > 10 ? 'Bozordan qimmatroq'
           : diff < -10 ? 'Bozordan arzonroq'
           : 'Bozor narxiga yaqin'
  };
}

// Hudud statistikasi
export function getRegionStats(regionId, lang = 'uz') {
  const inRegion = properties.filter(p => p.regionId === regionId);
  const sale = inRegion.filter(p => p.type === 'sale');
  const rent = inRegion.filter(p => p.type === 'rent');

  return {
    total: inRegion.length,
    forSale: sale.length,
    forRent: rent.length,
    avgSalePrice: sale.length ? Math.round(sale.reduce((s, p) => s + p.price, 0) / sale.length) : 0,
    avgRentPrice: rent.length ? Math.round(rent.reduce((s, p) => s + p.price, 0) / rent.length) : 0,
    regionName: getRegionName(regionId, lang)
  };
}

// Tuman bo'yicha taqsimot
export function getDistrictBreakdown(regionId) {
  const inRegion = properties.filter(p => p.regionId === regionId);
  const byDistrict = {};
  inRegion.forEach(p => {
    if (!byDistrict[p.districtId]) byDistrict[p.districtId] = [];
    byDistrict[p.districtId].push(p);
  });
  return Object.entries(byDistrict).map(([districtId, props]) => ({
    districtId,
    count: props.length,
    avgPrice: Math.round(props.reduce((s, p) => s + p.price, 0) / props.length)
  })).sort((a, b) => b.count - a.count);
}