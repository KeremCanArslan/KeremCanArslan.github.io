import { APP_NAME } from './config.js';
import { t } from './i18n.js';
import * as store from './store.js';
import { icon } from './icons.js';
import { announcerEl, el, langSwitchEl } from './ui.js';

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

  const showToast = (msg) => {
    clearTimeout(toastTimer);
    toastHost.replaceChildren(el('div', { class: 'toast' }, [el('span', { text: msg })]));
    toastTimer = setTimeout(() => {
      toastHost.replaceChildren();
    }, 3500);
  };
  const { node: announcer, announce } = announcerEl();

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
    onClick: (e) => {
      if (!history.state?.briefinaConfirm) history.pushState({ briefinaConfirm: true }, '');
      openRestartConfirm();
      openedBy = e.detail ? e : null;
      leaveUnmarked();
    },
  });
  const noteEl = el('div');
  const savedEl = el('div');

  const confirmDialog = el('dialog', { class: 'sheet' });
  confirmDialog.style.maxWidth = '420px';
  confirmDialog.style.margin = 'auto';
  confirmDialog.style.borderRadius = '20px';

  // The second half of a double click on the button lands beside the question, or on it in a narrow window.
  let openedBy = null;
  confirmDialog.addEventListener('click', (e) => {
    const isBeside = e.target === confirmDialog;
    const isSoon = openedBy && e.detail && e.timeStamp - openedBy.timeStamp < 600;
    if (isSoon && (isBeside || Math.hypot(e.clientX - openedBy.clientX, e.clientY - openedBy.clientY) <= 30)) e.stopPropagation();
    else if (isBeside) closeByPress(e);
  }, true);

  // The second half of a double click that closed it lands on what was behind it.
  let closedBy = null;
  const closeByPress = (e) => {
    if (e.detail) {
      closedBy = e;
      leaveUnmarked();
    }
    confirmDialog.close();
  };

  // The question is a step of its own: back closes it, and whatever else closes it takes the step away again.
  let restartTrigger = null;
  let onStepGone = null;
  let stepsWhenOpen = 0;
  let stepTimer = null;
  const stepGone = () => {
    clearTimeout(stepTimer);
    onStepGone?.();
    onStepGone = null;
  };
  // The step that cannot be taken away stays, but it asks nothing any more.
  const unmarkStep = () => {
    history.replaceState(null, '');
    stepGone();
  };
  confirmDialog.addEventListener('close', () => {
    if (restartTrigger) {
      restartTrigger.focus();
      restartTrigger = null;
    }
    if (!history.state?.briefinaConfirm) stepGone();
    else if (history.length > stepsWhenOpen) unmarkStep(); // the phone went on: back would only take its screen away
    else {
      history.back();
      stepTimer = setTimeout(unmarkStep, 1000);
    }
  });
  const onPopState = () => {
    if (history.state?.briefinaConfirm) {
      if (!confirmDialog.open) openRestartConfirm();
      return;
    }
    if (confirmDialog.open) confirmDialog.close();
    stepGone();
  };

  // When the question comes or goes, the second half of a double click lands on other text and would mark it.
  let settleTimer = null;
  const leaveUnmarked = () => {
    stageEl.classList.add('stage--settling');
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => stageEl.classList.remove('stage--settling'), 600);
  };

  const openRestartConfirm = () => {
    restartTrigger = document.activeElement;
    stepsWhenOpen = history.length;
    confirmDialog.replaceChildren(
      el('div', { class: 'sheet__head' }, [
        el('h2', { class: 'sheet__title', tabindex: '-1', autofocus: true, text: t('demo.restartTitle') }),
        el('button', {
          type: 'button',
          class: 'icon-btn',
          'aria-label': t('common.close'),
          onClick: closeByPress,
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
            restartBtn.disabled = true;
            leaveUnmarked();
            try {
              // The phones start over after the step is gone: going back would bring their old screen again.
              await new Promise((resolve) => {
                onStepGone = resolve;
                confirmDialog.close();
              });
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
          onClick: closeByPress,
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
    announcer,
    confirmDialog,
  ]);
  stageEl.addEventListener('click', (e) => {
    if (closedBy && e.detail && e.timeStamp - closedBy.timeStamp < 600
      && Math.hypot(e.clientX - closedBy.clientX, e.clientY - closedBy.clientY) <= 30) e.stopPropagation();
  }, true);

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
  window.addEventListener('popstate', onPopState);
  const unsub = store.subscribe(syncCopy);
  syncCopy();

  const meta = document.getElementById('theme-color-meta');
  if (meta) meta.setAttribute('content', '#F4F3F0');

  root.replaceChildren(stageEl);
  if (history.state?.briefinaConfirm) history.back(); // loaded again with the question open

  return () => {
    clearTimeout(toastTimer);
    clearTimeout(stepTimer);
    window.removeEventListener('message', onMessage);
    window.removeEventListener('popstate', onPopState);
    unsub();
  };
}
