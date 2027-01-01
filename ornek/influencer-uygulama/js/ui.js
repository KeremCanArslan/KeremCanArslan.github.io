import { APP_NAME, CURRENCY, PLATFORMS } from './config.js';
import { followers, followersPair, LANGS, t } from './i18n.js';
import { linkName } from './links.js';
import { getSettings } from './store.js';
import { icon } from './icons.js';

export const SUGGESTED_PHOTO = {
  beauty: 'skincare',
  fashion: 'bag',
  food: 'coffee',
  travel: 'suitcase',
  fitness: 'shoe',
  tech: 'headphones',
  home: 'vase',
  family: 'blocks',
};

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = String(value);
    else if (key === 'dataset') {
      for (const [dk, dv] of Object.entries(value)) {
        if (dv != null) node.dataset[dk] = String(dv);
      }
    } else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'checked' || key === 'value' || key === 'disabled' || key === 'readOnly') {
      node[key] = value;
    } else {
      node.setAttribute(key, value === true ? '' : String(value));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child == null || child === false) continue;
    node.appendChild(typeof child === 'string' || typeof child === 'number'
      ? document.createTextNode(String(child))
      : child);
  }
  return node;
}

// What the screen shows by itself: only a screen reader says it.
export function announcerEl() {
  const node = el('div', { class: 'sr-only', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
  let timer = null;
  const announce = (message) => {
    clearTimeout(timer);
    node.textContent = message;
    timer = setTimeout(() => { node.textContent = ''; }, 3500);
  };
  return { node, announce };
}

export function photoUrl(name) {
  return `./img/photos/${name}.webp`;
}

export function photoEl(name, { eager = false, alt = '' } = {}) {
  const attrs = {
    src: photoUrl(name),
    width: '1200',
    height: '670',
    alt,
    decoding: 'async',
  };
  if (eager) attrs.fetchpriority = 'high';
  else attrs.loading = 'lazy';
  return el('img', attrs);
}

export function initials(name) {
  const lang = getSettings().lang;
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return APP_NAME.slice(0, 1).toLocaleUpperCase(lang);
  const chars = parts.slice(0, 2).map(part => [...part][0] || '').join('');
  return chars.toLocaleUpperCase(lang);
}

export function avatarEl(person, { large = false, pink = false, xl = false, small = false } = {}) {
  const cls = ['avatar'];
  if (large) cls.push('avatar--lg');
  if (xl) cls.push('avatar--xl');
  if (small) cls.push('avatar--sm');
  // Own picture first, then the drawn face or logo of a sample profile.
  const sample = person?.avatar?.startsWith('b') ? `./img/logos/${person.avatar}.svg` : `./img/avatars/${person?.avatar}.webp`;
  const src = person?.photo || (person?.avatar ? sample : null);
  if (pink && !src) cls.push('avatar--pink');
  if (src) {
    return el('span', { class: cls.join(' '), 'aria-hidden': 'true' }, el('img', {
      src,
      width: '256',
      height: '256',
      alt: '',
      loading: 'lazy',
      decoding: 'async',
    }));
  }
  return el('span', { class: cls.join(' '), 'aria-hidden': 'true', text: initials(person?.name) });
}

export function fitInfo(result) {
  const { state, have, min, platform } = result;
  if (state === 'yes') {
    return { text: t('fit.yes', { n: followers(have) }), isYes: true, state };
  }
  if (state === 'low') {
    const [needed, own] = followersPair(min, have);
    return { text: t('fit.low', { min: needed, n: own }), isYes: false, state };
  }
  if (state === 'noPlatform') {
    return { text: t('fit.noPlatform', { platform: t(`platform.${platform}`) }), isYes: false, state };
  }
  if (state === 'applied') return { text: t('fit.applied'), isYes: false, state };
  if (state === 'accepted') return { text: t('fit.accepted'), isYes: true, state };
  if (state === 'declined') return { text: t('fit.declined'), isYes: false, state };
  return { text: t('fit.closed'), isYes: false, state };
}

export function fitStripEl(result) {
  const info = fitInfo(result);
  return el('div', {
    class: `fit-strip ${info.isYes ? 'fit-strip--yes' : 'fit-strip--neutral'}`,
  }, [
    info.isYes ? icon('check', 16) : null,
    el('span', { text: info.text }),
  ]);
}

export function metaListEl(items) {
  const valid = items.filter(Boolean);
  return el('div', { class: 'meta-wrap' },
    el('ul', { class: 'meta-list' }, valid.map(text => el('li', { class: 'meta-item', text }))));
}

export function langSwitchEl(currentLang, onPick, extraClass = '') {
  return el('div', {
    class: `lang-row ${extraClass}`.trim(),
    role: 'group',
    'aria-label': t('demo.language'),
  }, LANGS.map(code => el('button', {
    type: 'button',
    class: 'lang-pill',
    'aria-pressed': String(currentLang === code),
    'aria-label': code.toUpperCase(),
    onClick: () => onPick(code),
  }, el('span', { class: 'lang-pill__inner', text: code.toUpperCase(), translate: 'no' }))));
}

export function currencySymbol() {
  if (CURRENCY === 'EUR') return '€';
  return CURRENCY;
}

export function dateToIso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(days, base = new Date()) {
  const d = new Date(base);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return dateToIso(d);
}

export function isExpired(date, base = new Date()) {
  const today = new Date(base);
  today.setHours(0, 0, 0, 0);
  return date < today;
}

export function setFieldError(control, errEl, key, vars = {}) {
  const message = key ? t(key, vars) : '';
  errEl.textContent = message;
  if (control) {
    if (message) {
      control.setAttribute('aria-invalid', 'true');
      control.setAttribute('aria-describedby', errEl.id);
    } else {
      control.removeAttribute('aria-invalid');
      const helpId = control.dataset.helpId;
      if (helpId) control.setAttribute('aria-describedby', helpId);
      else control.removeAttribute('aria-describedby');
    }
  }
  const prefix = control?.closest('.input-prefix');
  if (prefix) prefix.classList.toggle('input-prefix--error', Boolean(message));
}

// A link that opens in a new tab. Sample profiles are made up: the same button only says so.
export function profileLinkEl(ctx, { url, sample = false, text, className = '' }) {
  const attrs = { class: `link-pill ${className}`.trim() };
  const children = [el('span', { class: 'link-pill__text', text }), icon('external', 16)];
  if (url) {
    return el('a', {
      ...attrs,
      href: url,
      target: '_blank',
      rel: 'noopener noreferrer',
      onClick: (e) => e.currentTarget.blur(),
    }, children);
  }
  if (!sample) return null;
  return el('button', { ...attrs, type: 'button', onClick: () => ctx.showToast(t('link.sample')) }, children);
}

// The addresses beyond the three platforms, named after their domain. Null when there are none.
export function otherLinksEl(ctx, urls) {
  if (!urls.length) return null;
  return el('div', { class: 'link-wrap' }, urls.map(url => profileLinkEl(ctx, { url, text: linkName(url) })));
}

export function orderedFollowerPairs(followerMap, primaryPlatform) {
  const ordered = primaryPlatform
    ? [primaryPlatform, ...PLATFORMS.filter(p => p !== primaryPlatform)]
    : [...PLATFORMS];
  const rows = [];
  for (const platform of ordered) {
    if (followerMap && Number.isSafeInteger(followerMap[platform])) {
      rows.push({ platform, count: followerMap[platform], primary: platform === primaryPlatform });
    }
  }
  return rows;
}

export function progressEl(step, total) {
  const segs = [];
  for (let i = 1; i <= total; i++) {
    segs.push(el('span', { class: `progress__seg ${i <= step ? 'progress__seg--active' : ''}` }));
  }
  const track = el('div', { class: 'progress__track', 'aria-hidden': 'true' }, segs);
  track.style.gridTemplateColumns = `repeat(${total}, minmax(0, 1fr))`;
  return el('div', { class: 'progress' }, [
    el('p', { class: 'progress__label', text: t('common.stepOf', { n: step, total }) }),
    track,
  ]);
}
