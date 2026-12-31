import { APP_NAME } from '../config.js';
import { t } from '../i18n.js';
import * as store from '../store.js';
import { el, langSwitchEl, photoEl } from '../ui.js';

const WELCOME_PHOTOS = ['perfume', 'shoe', 'espresso', 'headphones'];

export function renderWelcome(ctx) {
  const lang = store.getSettings().lang;

  const main = el('div', { class: 'welcome' }, [
    el('header', { class: 'welcome__head' }, [
      el('div', { class: 'brand-mark', text: APP_NAME, translate: 'no' }),
      langSwitchEl(lang, (code) => ctx.changeLang(code)),
    ]),
    el('div', { class: 'welcome__grid', 'aria-hidden': 'true' },
      WELCOME_PHOTOS.map(name => el('div', { class: 'welcome__tile' }, photoEl(name, { eager: true })))),
    el('div', { class: 'welcome__body' }, [
      el('h1', { class: 'welcome__title', tabindex: '-1', text: t('welcome.title') }),
      el('div', { class: 'welcome__actions' }, [
        el('button', {
          type: 'button',
          class: 'role-btn',
          onClick: () => ctx.enterRole('brand'),
        }, [
          el('span', { class: 'role-btn__main', text: t('welcome.brand') }),
          el('span', { class: 'role-btn__sub', text: t('welcome.brandSub') }),
        ]),
        el('button', {
          type: 'button',
          class: 'role-btn',
          onClick: () => ctx.enterRole('influencer'),
        }, [
          el('span', { class: 'role-btn__main', text: t('welcome.influencer') }),
          el('span', { class: 'role-btn__sub', text: t('welcome.influencerSub') }),
        ]),
      ]),
    ]),
  ]);

  return {
    title: t('welcome.title'),
    showDemoBar: false,
    tabs: null,
    content: main,
  };
}

export function renderNotFound(ctx) {
  const homePath = ctx.lockedRole === 'brand'
    ? '/brand/home'
    : ctx.lockedRole === 'influencer'
      ? '/influencer/home'
      : '/';

  const content = el('div', { class: 'state-screen' }, [
    el('h1', { class: 'page-title', tabindex: '-1', text: t('common.notFound') }),
    el('div', { class: 'stack-actions' }, [
      el('button', {
        type: 'button',
        class: 'btn btn--primary',
        text: t('common.goHome'),
        onClick: () => ctx.navigate(homePath),
      }),
    ]),
  ]);

  return {
    title: t('common.notFound'),
    showDemoBar: true,
    tabs: null,
    content,
  };
}
