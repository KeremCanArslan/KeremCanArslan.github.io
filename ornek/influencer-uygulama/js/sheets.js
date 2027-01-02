import { GIVES, PLATFORMS, TYPES } from './config.js';
import { followers, langName, LANGS, money, t, tn } from './i18n.js';
import * as store from './store.js';
import * as validate from './validate.js';
import { icon } from './icons.js';
import { el, fitInfo, setFieldError } from './ui.js';
import { rewardEl } from './cards.js';

const BUDGET_CHOICES = [null, 300, 500, 1000];
const NEED_CHOICES = [null, 10000, 25000, 50000];

export function renderSheetContent(dialog, sheetName, query, ctx) {
  for (const node of [...dialog.children]) if (!node.matches('.toast-host')) node.remove(); // an error stays for its time
  const titleId = 'sheet-title';
  dialog.setAttribute('aria-labelledby', titleId);

  const head = (titleText) => el('div', { class: 'sheet__head' }, [
    el('h2', { id: titleId, class: 'sheet__title', tabindex: '-1', autofocus: true, text: titleText }),
    el('button', {
      type: 'button',
      class: 'icon-btn',
      'aria-label': t('common.close'),
      onClick: () => ctx.closeSheet(),
    }, icon('close', 20)),
  ]);

  if (sheetName === 'menu') {
    const lang = store.getSettings().lang;
    const langChoices = el('div', { class: 'chip-wrap', role: 'group', 'aria-label': t('demo.language') },
      LANGS.map(code => el('button', {
        type: 'button',
        class: 'chip',
        'aria-pressed': String(lang === code),
        onClick: () => ctx.changeLang(code),
        text: `${code.toUpperCase()}  ${langName(code)}`,
      })));

    const actions = [
      el('button', {
        type: 'button',
        class: 'btn btn--secondary',
        text: t('demo.restart'),
        onClick: () => ctx.replaceSheet('restart'),
      }),
    ];

    if (!ctx.lockedRole) {
      actions.push(el('button', {
        type: 'button',
        class: 'btn btn--soft',
        text: t('demo.start'),
        onClick: () => {
          ctx.closeSheetAndGo('/');
        },
      }));
    }

    dialog.append(
      head(t('demo.menu')),
      el('div', { class: 'sheet__body' }, [
        el('div', { class: 'field' }, [
          el('span', { class: 'field__label', text: t('demo.language') }),
          langChoices,
        ]),
        el('div', { class: 'stack-actions' }, actions),
        el('div', { class: 'sheet-notes' }, [
          el('p', { class: 'muted-copy', text: t('demo.note') }),
          el('p', { class: 'muted-copy', text: t('demo.logoNote') }),
          el('p', { class: 'muted-copy', text: t('demo.savedLocal') }),
        ]),
      ]),
    );
    return true;
  }

  if (sheetName === 'restart') {
    dialog.append(
      head(t('demo.restartTitle')),
      el('div', { class: 'sheet__body' }, [
        el('p', { class: 'body-copy', text: t('demo.restartText') }),
      ]),
      el('div', { class: 'sheet__foot' }, [
        el('button', {
          type: 'button',
          class: 'btn btn--primary',
          text: t('demo.restart'),
          onClick: () => ctx.performRestart(),
        }),
        el('button', {
          type: 'button',
          class: 'btn btn--secondary',
          text: t('common.cancel'),
          onClick: () => ctx.closeSheet(),
        }),
      ]),
    );
    return true;
  }

  if (sheetName === 'filters') {
    const draft = { ...ctx.getFilters() };
    const showBtn = el('button', {
      type: 'button',
      class: 'btn btn--primary',
      onClick: () => {
        ctx.setFilters(draft);
        ctx.closeSheet();
      },
    });

    const syncCount = () => {
      const count = store.announcements(draft).length;
      showBtn.textContent = tn('find.show', count);
    };

    const makeChoiceGroup = (labelText, options, currentVal, onSelect) => {
      const buttons = [];
      const wrap = el('div', { class: 'chip-wrap', role: 'group', 'aria-label': labelText });
      for (const opt of options) {
        const btn = el('button', {
          type: 'button',
          class: 'chip',
          'aria-pressed': String(currentVal === opt.value),
          text: opt.label,
          onClick: () => {
            onSelect(opt.value);
            for (const item of buttons) {
              item.el.setAttribute('aria-pressed', String(item.value === opt.value));
            }
            syncCount();
          },
        });
        buttons.push({ el: btn, value: opt.value });
        wrap.appendChild(btn);
      }
      return {
        node: el('div', { class: 'field' }, [
          el('span', { class: 'field__label', text: labelText }),
          wrap,
        ]),
        reset(val) {
          for (const item of buttons) item.el.setAttribute('aria-pressed', String(item.value === val));
        },
      };
    };

    const typeGroup = makeChoiceGroup(
      t('post.type'),
      [{ value: null, label: t('find.allTypes') }, ...TYPES.map(k => ({ value: k, label: t(`type.${k}`) }))],
      draft.type ?? null,
      val => { draft.type = val; },
    );

    const platformGroup = makeChoiceGroup(
      t('post.platform'),
      [{ value: null, label: t('find.anyPlatform') }, ...PLATFORMS.map(k => ({ value: k, label: t(`platform.${k}`) }))],
      draft.platform ?? null,
      val => { draft.platform = val; },
    );

    const giveGroup = makeChoiceGroup(
      t('give.get'),
      [{ value: null, label: t('find.any') }, ...GIVES.map(k => ({ value: k, label: t(`give.${k}`) }))],
      draft.give ?? null,
      val => { draft.give = val; },
    );

    const budgetGroup = makeChoiceGroup(
      t('find.minBudget'),
      BUDGET_CHOICES.map(v => ({ value: v, label: v == null ? t('find.any') : money(v) })),
      draft.minBudget ?? null,
      val => { draft.minBudget = val; },
    );

    const needGroup = makeChoiceGroup(
      t('find.need'),
      NEED_CHOICES.map(v => ({ value: v, label: v == null ? t('find.any') : t('find.needMax', { n: followers(v) }) })),
      draft.maxNeed ?? null,
      val => { draft.maxNeed = val; },
    );

    const fitCheckbox = el('input', {
      type: 'checkbox',
      class: 'toggle-check',
      id: 'filter-only-fit',
      checked: Boolean(draft.onlyFit),
      onChange: (e) => {
        draft.onlyFit = e.target.checked;
        syncCount();
      },
    });

    const onlyFitRow = el('label', { class: 'toggle-row', for: 'filter-only-fit' }, [
      el('span', { class: 'toggle-row__label', text: t('find.onlyFit') }),
      fitCheckbox,
    ]);

    syncCount();

    dialog.append(
      head(t('find.filters')),
      el('div', { class: 'sheet__body' }, [
        typeGroup.node,
        platformGroup.node,
        giveGroup.node,
        budgetGroup.node,
        needGroup.node,
        onlyFitRow,
      ]),
      el('div', { class: 'sheet__foot' }, [
        showBtn,
        el('button', {
          type: 'button',
          class: 'btn btn--secondary',
          text: t('find.clear'),
          onClick: () => {
            draft.type = null;
            draft.platform = null;
            draft.give = null;
            draft.minBudget = null;
            draft.maxNeed = null;
            draft.onlyFit = false;
            typeGroup.reset(null);
            platformGroup.reset(null);
            giveGroup.reset(null);
            budgetGroup.reset(null);
            needGroup.reset(null);
            fitCheckbox.checked = false;
            syncCount();
            ctx.setFilters(draft);
          },
        }),
      ]),
    );
    return true;
  }

  if (sheetName === 'apply') {
    const annId = ctx.currentRouteAnnId();
    const ann = annId ? store.announcement(annId) : null;
    if (!ann || store.fit(ann.id).state !== 'yes') return false;

    const draftKey = `note:${ann.id}:${store.getInfluencer().id}`;
    const existingDraft = store.getDraft(draftKey);
    const initialNote = typeof existingDraft?.note === 'string' ? existingDraft.note : '';

    const noteId = 'apply-note-input';
    const errId = 'apply-note-err';
    const counter = el('span', { class: 'field__counter' });
    const errEl = el('p', { id: errId, class: 'field__err', role: 'alert' });
    const textarea = el('textarea', {
      id: noteId,
      name: 'note',
      class: 'textarea',
      rows: '4',
      placeholder: t('apply.notePh'),
      autocomplete: 'off',
      enterkeyhint: 'enter',
      value: initialNote,
    });

    const updateCounter = () => {
      const len = [...textarea.value.trim()].length;
      counter.textContent = `${len} / 400`;
      counter.classList.toggle('field__counter--over', len > 400);
    };
    updateCounter();

    textarea.addEventListener('input', () => {
      updateCounter();
      ctx.writeDraft(draftKey, { note: textarea.value });
      if (errEl.textContent) {
        const err = validate.note(textarea.value);
        if (!err) setFieldError(textarea, errEl, null);
      }
    });

    let submitting = false;
    const submit = () => {
      if (submitting) return;
      const err = validate.note(textarea.value);
      if (err) {
        setFieldError(textarea, errEl, err, { max: 400 });
        textarea.focus();
        errEl.scrollIntoView({ block: 'nearest' });
        return;
      }
      submitting = true;
      const result = store.apply(ann.id, textarea.value.trim());
      if (result.ok) {
        ctx.clearDraftSilent(draftKey);
        ctx.finishApply(ann.id);
      } else {
        ctx.showToast(fitInfo(store.fit(ann.id)).text);
        ctx.closeSheet();
      }
    };

    const form = el('form', {
      class: 'sheet__form',
      novalidate: true,
      onSubmit: (e) => {
        e.preventDefault();
        submit();
      },
    }, [
      el('div', { class: 'sheet__body' }, [
        rewardEl(ann),
        el('div', { class: 'field' }, [
          el('div', { class: 'field__head' }, [
            el('label', { class: 'field__label', for: noteId, text: t('apply.note') }),
            counter,
          ]),
          textarea,
          errEl,
          el('p', { class: 'field__hint', text: t('apply.sends') }),
        ]),
      ]),
      el('div', { class: 'sheet__foot' }, [
        el('button', { type: 'submit', class: 'btn btn--primary', text: t('apply.send') }),
      ]),
    ]);

    dialog.append(head(t('apply.title', { brand: ann.brand.name })), form);
    return true;
  }

  if (sheetName === 'delete') {
    const id = query.get('id');
    const role = ctx.activeRole();
    if (!store.ownsPost(role, id)) return false;

    let busy = false;
    dialog.append(
      head(t('posts.deleteTitle')),
      el('div', { class: 'sheet__body' }, [
        el('p', { class: 'body-copy', text: t('posts.deleteText') }),
      ]),
      el('div', { class: 'sheet__foot' }, [
        el('button', {
          type: 'button',
          class: 'btn btn--primary',
          text: t('posts.delete'),
          onClick: async () => {
            if (busy) return;
            busy = true;
            ctx.holdTaps();
            let message = 'posts.deleted';
            try {
              await ctx.quietly(() => store.deletePost(role, id));
            } catch {
              message = 'posts.cleanupFailed';
            }
            ctx.showToast(t(message), { persistNextNav: true });
            ctx.closeSheet(); // the page of the post is gone as well: it leads on to the screen before it
          },
        }),
        el('button', {
          type: 'button',
          class: 'btn btn--secondary',
          text: t('common.cancel'),
          onClick: () => ctx.closeSheet(),
        }),
      ]),
    );
    return true;
  }

  if (sheetName === 'withdraw') {
    const appId = query.get('id');
    const app = store.myApplications().find(item => item.id === appId && item.status === 'pending');
    if (!app) return false;

    let busy = false;
    dialog.append(
      head(t('apps.withdrawTitle')),
      el('div', { class: 'sheet__body' }, [
        el('p', { class: 'body-copy', text: t('apps.withdrawText', { brand: app.announcement.brand.name }) }),
        app.hasChat ? el('p', { class: 'body-copy', text: t('apps.withdrawChat') }) : null,
      ]),
      el('div', { class: 'sheet__foot' }, [
        el('button', {
          type: 'button',
          class: 'btn btn--primary',
          text: t('apps.withdraw'),
          onClick: async () => {
            if (busy) return;
            busy = true;
            ctx.holdTaps();
            try {
              if (await store.withdraw(app.id)) ctx.showToast(t('apps.withdrawn'));
            } catch {
              ctx.showToast(t('chat.cleanupFailed'));
            }
            ctx.closeSheet();
          },
        }),
        el('button', {
          type: 'button',
          class: 'btn btn--secondary',
          text: t('common.cancel'),
          onClick: () => ctx.closeSheet(),
        }),
      ]),
    );
    return true;
  }

  return false;
}
