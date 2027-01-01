import { APP_NAME } from './config.js';
import { t } from './i18n.js';
import * as store from './store.js';
import { icon } from './icons.js';
import { el, langSwitchEl } from './ui.js';

function flatText(str) {
  return String(str || '').replace(/\s*\n+\s*/g, ' ').trim();
}

export function mountStage(root, mode, initialHash) {
  const isDual = mode === 'dual';
  let toastTimer = null;

  const toastHost = el('div', {
    class: 'stage-toast',
    role: 'status',
    'aria-live': 'polite',
    'aria-atomic': 'true',
  });

  const say = (node) => {
    clearTimeout(toastTimer);
    toastHost.replaceChildren(node);
    toastTimer = setTimeout(() => {
      toastHost.replaceChildren();
    }, 3500);
  };
  const showToast = (msg) => say(el('div', { class: 'toast' }, [el('span', { text: msg })]));
  // For what the phones show by themselves: only a screen reader says it.
  const announce = (msg) => say(el('span', { class: 'sr-only', text: msg }));

  const iframes = [];
  // Phones without storage cannot read what the stage saves, so choices also travel as messages.
  const tellPhones = (message, except = null) => {
    for (const { iframe } of iframes) {
      if (iframe.contentWindow !== except) iframe.contentWindow?.postMessage(message, location.origin);
    }
  };
  const langMessage = () => ({ type: 'briefina:lang', lang: store.getSettings().lang });

  const makePhone = (view, hash, captionEl) => {
    const src = `./index.html?view=${view}${hash || ''}`;
    const iframe = el('iframe', {
      class: 'phone-frame__screen',
      src,
      title: captionEl ? captionEl.textContent : APP_NAME,
      onLoad: () => tellPhones(langMessage()),
    });
    iframes.push({ iframe, view, captionEl });
    return el('div', { class: 'phone-col' }, [
      captionEl,
      el('div', { class: 'phone-frame' }, iframe),
    ]);
  };

  const appNameEl = el('div', { class: 'stage__app', text: APP_NAME, translate: 'no' });
  const logoNoteEl = el('div', { class: 'stage__logo-note' });
  const titleEl = el('h1', { class: 'stage__title' });
  const textEl = el('p', { class: 'stage__text' });
  const langSlot = el('div', { class: 'stage__lang' });
  const restartBtn = el('button', {
    type: 'button',
    class: 'btn btn--secondary stage__restart',
    onClick: () => openRestartConfirm(),
  });
  const noteEl = el('div');
  const savedEl = el('div');

  const confirmDialog = el('dialog', { class: 'sheet' });
  confirmDialog.style.maxWidth = '420px';
  confirmDialog.style.margin = 'auto';
  confirmDialog.style.borderRadius = '20px';

  confirmDialog.addEventListener('click', (e) => {
    if (e.target === confirmDialog) confirmDialog.close();
  });

  let restartTrigger = null;
  confirmDialog.addEventListener('close', () => {
    if (restartTrigger) {
      restartTrigger.focus();
      restartTrigger = null;
    }
  });

  const openRestartConfirm = () => {
    restartTrigger = document.activeElement;
    confirmDialog.replaceChildren(
      el('div', { class: 'sheet__head' }, [
        el('h2', { class: 'sheet__title', tabindex: '-1', autofocus: true, text: t('demo.restartTitle') }),
        el('button', {
          type: 'button',
          class: 'icon-btn',
          'aria-label': t('common.close'),
          onClick: () => confirmDialog.close(),
        }, icon('close', 20)),
      ]),
      el('div', { class: 'sheet__body' }, [
        el('p', { class: 'body-copy', text: t('demo.restartText') }),
      ]),
      el('div', { class: 'sheet__foot' }, [
        el('button', {
          type: 'button',
          class: 'btn btn--primary',
          text: t('demo.restart'),
          onClick: async (event) => {
            event.currentTarget.disabled = true;
            confirmDialog.close();
            restartBtn.disabled = true;
            try {
              const filesCleared = await store.restart();
              tellPhones({ type: 'briefina:restarted' });
              if (filesCleared) announce(t('demo.restarted'));
              else showToast(t('chat.restartFailed'));
            } finally {
              restartBtn.disabled = false;
            }
          },
        }),
        el('button', {
          type: 'button',
          class: 'btn btn--secondary',
          text: t('common.cancel'),
          onClick: () => confirmDialog.close(),
        }),
      ]),
    );
    confirmDialog.showModal();
  };

  const phonesEl = el('div', { class: 'stage__phones' });
  if (isDual) {
    if (!store.getBrand()) store.useSampleBrand({ byItself: true });
    if (!store.getInfluencer()) store.useSampleInfluencer({ byItself: true });
    const brandCaption = el('div', { class: 'phone-col__caption' });
    const infCaption = el('div', { class: 'phone-col__caption' });
    phonesEl.append(
      makePhone('brand', '#/brand/home', brandCaption),
      makePhone('influencer', '#/influencer/home', infCaption),
    );
  } else {
    phonesEl.append(makePhone('app', initialHash || '#/', null));
  }

  const stageEl = el('main', { class: `stage ${isDual ? 'stage--dual' : ''}`.trim() }, [
    el('div', { class: 'stage__inner' }, [
      el('section', { class: 'stage__info' }, [
        el('div', { class: 'stage__brand' }, [appNameEl, logoNoteEl]),
        titleEl,
        textEl,
        el('div', { class: 'stage__controls' }, [langSlot, restartBtn]),
        el('div', { class: 'stage__notes' }, [noteEl, savedEl]),
      ]),
      phonesEl,
    ]),
    toastHost,
    confirmDialog,
  ]);

  const syncCopy = () => {
    const lang = store.getSettings().lang;
    document.documentElement.lang = lang;
    document.title = `${APP_NAME} | ${flatText(t('stage.title'))}`;
    const descMeta = document.getElementById('meta-description');
    if (descMeta) descMeta.setAttribute('content', flatText(isDual ? t('stage.text') : t('stage.textSingle')));
    logoNoteEl.textContent = t('demo.logoNote');
    titleEl.textContent = t('stage.title');
    textEl.textContent = isDual ? t('stage.text') : t('stage.textSingle');
    restartBtn.textContent = t('demo.restart');
    noteEl.textContent = t('demo.note');
    savedEl.textContent = t('demo.savedLocal');
    langSlot.replaceChildren(langSwitchEl(lang, (code) => {
      store.setLang(code);
      tellPhones(langMessage());
    }));
    for (const entry of iframes) {
      if (entry.view === 'brand' && entry.captionEl) {
        entry.captionEl.textContent = t('stage.brandPhone');
        entry.iframe.title = t('stage.brandPhone');
      } else if (entry.view === 'influencer' && entry.captionEl) {
        entry.captionEl.textContent = t('stage.influencerPhone');
        entry.iframe.title = t('stage.influencerPhone');
      } else {
        entry.iframe.title = APP_NAME;
      }
    }
  };

  const onMessage = (event) => {
    if (event.origin !== location.origin) return;
    if (!iframes.some(entry => entry.iframe.contentWindow === event.source)) return;
    if (event.data?.type === 'briefina:lang') store.setLang(event.data.lang);
    else if (event.data?.type === 'briefina:restarted') tellPhones({ type: 'briefina:restarted' }, event.source);
  };

  window.addEventListener('message', onMessage);
  const unsub = store.subscribe(syncCopy);
  syncCopy();

  const meta = document.getElementById('theme-color-meta');
  if (meta) meta.setAttribute('content', '#F4F3F0');

  root.replaceChildren(stageEl);

  return () => {
    clearTimeout(toastTimer);
    window.removeEventListener('message', onMessage);
    unsub();
  };
}
