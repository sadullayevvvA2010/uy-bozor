// LocalStorage wrapper
const KEYS = {
  FAVORITES: 'uybozor_favorites',
  THEME: 'uybozor_theme',
  LANG: 'uybozor_lang',
  USER: 'uybozor_user',
  MY_LISTINGS: 'uybozor_my_listings',
  PRICE_CHANGES: 'uybozor_price_changes'
};

export const storage = {
  get(key, fallback = null) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove(key) { localStorage.removeItem(key); }
};

export const favorites = {
  getAll() { return storage.get(KEYS.FAVORITES, []); },
  isFav(id) { return this.getAll().includes(Number(id)); },
  toggle(id) {
    const list = this.getAll();
    const numId = Number(id);
    const idx = list.indexOf(numId);
    if (idx > -1) list.splice(idx, 1);
    else list.push(numId);
    storage.set(KEYS.FAVORITES, list);
    return idx === -1;
  },
  count() { return this.getAll().length; }
};

export const theme = {
  get() { return storage.get(KEYS.THEME, 'light'); },
  set(t) { storage.set(KEYS.THEME, t); document.documentElement.setAttribute('data-theme', t); },
  toggle() {
    const next = this.get() === 'light' ? 'dark' : 'light';
    this.set(next);
    return next;
  },
  init() { document.documentElement.setAttribute('data-theme', this.get()); }
};

export const lang = {
  get() { return storage.get(KEYS.LANG, 'uz'); },
  set(l) { storage.set(KEYS.LANG, l); },
  init() { return this.get(); }
};

export const user = {
  get() { return storage.get(KEYS.USER, null); },
  set(u) { storage.set(KEYS.USER, u); },
  clear() { storage.remove(KEYS.USER); },
  isLoggedIn() { return !!this.get(); }
};

export const myListings = {
  getAll() { return storage.get(KEYS.MY_LISTINGS, []); },
  add(listing) {
    const list = this.getAll();
    listing.id = Date.now();
    list.unshift(listing);
    storage.set(KEYS.MY_LISTINGS, list);
    return listing;
  },
  remove(id) {
    const list = this.getAll().filter(l => l.id !== Number(id));
    storage.set(KEYS.MY_LISTINGS, list);
  }
};

export const priceChanges = {
  getAll() { return storage.get(KEYS.PRICE_CHANGES, {}); },
  track(id, price) {
    const all = this.getAll();
    if (!all[id]) {
      all[id] = { initial: price, current: price, history: [price] };
      storage.set(KEYS.PRICE_CHANGES, all);
    }
  },
  getChange(id) {
    const all = this.getAll();
    const entry = all[id];
    if (!entry) return null;
    return entry.current - entry.initial;
  }
};