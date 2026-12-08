import { renderHeader, renderFooter } from './app.js';
import { theme, lang, user } from './storage.js';
import { t, setLang, applyTranslations } from './i18n.js';
import { showToast } from './utils.js';

theme.init();
setLang(lang.get());
renderHeader();
renderFooter();

let mode = 'login';
const form = document.getElementById('authForm');
const tabs = document.querySelectorAll('.auth-tab');
const title = document.getElementById('authTitle');
const submitBtn = document.getElementById('submitBtn');

function setMode(m) {
  mode = m;
  tabs.forEach(tb => tb.classList.toggle('active', tb.dataset.tab === m));
  const nameField = form.querySelector('[data-field="name"]');
  nameField.style.display = m === 'register' ? 'block' : 'none';
  title.textContent = m === 'login' ? t('auth.login') : t('auth.register');
  submitBtn.textContent = m === 'login' ? t('auth.loginBtn') : t('auth.registerBtn');
}

tabs.forEach(tb => tb.addEventListener('click', () => setMode(tb.dataset.tab)));

form.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(form);
  const data = Object.fromEntries(fd);

  if (mode === 'register' && (!data.name || data.name.length < 2)) {
    showToast('Ism kamida 2 belgi', 'error');
    return;
  }

  user.set({
    name: data.name || data.phone,
    phone: data.phone,
    registeredAt: new Date().toISOString()
  });

  showToast(mode === 'login' ? t('auth.loginSuccess') : t('auth.registerSuccess'), 'success');
  setTimeout(() => location.href = 'profile.html', 800);
});

applyTranslations();