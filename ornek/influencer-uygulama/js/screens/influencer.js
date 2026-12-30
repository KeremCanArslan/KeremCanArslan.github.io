import { PLATFORMS, TYPES } from '../config.js';
import {
  day, followers, followersPair, money, number, parseNumber, pick, t,
} from '../i18n.js';
import * as store from '../store.js';
import * as validate from '../validate.js';
import { icon } from '../icons.js';
import {
  avatarEl, el, fitStripEl, mailtoHref, metaListEl, orderedFollowerPairs, photoEl, progressEl, setFieldError,
} from '../ui.js';

let profileEditState = null;
let unseenAppsSnapshot = new Set();

export function clearInfluencerUiState() {
  profileEditState = null;
  unseenAppsSnapshot = new Set();
}

export function isInfJoinStep1Valid(draft) {
  return Boolean(
    draft
    && validate.name(draft.name) === null
    && validate.city(draft.city) === null
    && validate.email(draft.email) === null,
  );
}

export function renderInfJoinStep1(ctx) {
  const draft = store.getDraft('infJoin') || { name: '', city: '', email: '', type: '', followers: {} };
  const save = () => ctx.writeDraft('infJoin', draft);

  const nameErr = el('p', { id: 'ij-name-err', class: 'field__err', role: 'alert' });
  const nameInput = el('input', {
    id: 'ij-name',
    name: 'name',
    type: 'text',
    class: 'input',
    autocomplete: 'name',
    enterkeyhint: 'next',
    value: draft.name || '',
    onInput: (e) => {
      draft.name = e.target.value;
      save();
      if (nameErr.textContent && !validate.name(draft.name)) setFieldError(nameInput, nameErr, null);
    },
  });

  const cityErr = el('p', { id: 'ij-city-err', class: 'field__err', role: 'alert' });
  const cityInput = el('input', {
    id: 'ij-city',
    name: 'city',
    type: 'text',
    class: 'input',
    autocomplete: 'address-level2',
    enterkeyhint: 'next',
    value: draft.city || '',
    onInput: (e) => {
      draft.city = e.target.value;
      save();
      if (cityErr.textContent && !validate.city(draft.city)) setFieldError(cityInput, cityErr, null);
    },
  });

  const emailHelpId = 'ij-email-help';
  const emailErr = el('p', { id: 'ij-email-err', class: 'field__err', role: 'alert' });
  const emailInput = el('input', {
    id: 'ij-email',
    name: 'email',
    type: 'email',
    inputmode: 'email',
    class: 'input',
    autocomplete: 'email',
    spellcheck: 'false',
    autocapitalize: 'none',
    enterkeyhint: 'next',
    'aria-describedby': emailHelpId,
    dataset: { helpId: emailHelpId },
    value: draft.email || '',
    onInput: (e) => {
      draft.email = e.target.value;
      save();
      if (emailErr.textContent && !validate.email(draft.email)) setFieldError(emailInput, emailErr, null);
    },
  });

  const formId = 'inf-join-1';
  const handleNext = (e) => {
    e.preventDefault();
    const eName = validate.name(draft.name);
    const eCity = validate.city(draft.city);
    const eEmail = validate.email(draft.email);
    setFieldError(nameInput, nameErr, eName, { max: 60 });
    setFieldError(cityInput, cityErr, eCity, { max: 60 });
    setFieldError(emailInput, emailErr, eEmail);
    if (eName) { nameInput.focus(); return; }
    if (eCity) { cityInput.focus(); return; }
    if (eEmail) { emailInput.focus(); return; }
    save();
    ctx.navigate('/influencer/join/2');
  };

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack('/'),
      }, icon('back', 20)),
    ]),
    progressEl(1, 2),
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('infJoin.title') }),
    ]),
    el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleNext }, [
      el('button', {
        type: 'button',
        class: 'shortcut-card',
        onClick: () => {
          store.useSampleInfluencer();
          ctx.clearDraftSilent('infJoin');
          ctx.navigate('/influencer/find');
        },
      }, [
        el('div', {}, [
          el('div', { class: 'shortcut-card__title', text: t('infJoin.sample') }),
          el('div', { class: 'shortcut-card__sub', text: t('infJoin.sampleSub') }),
        ]),
        icon('chevronRight', 20),
      ]),
      el('div', { class: 'field' }, [
        el('label', { class: 'field__label', for: 'ij-name', text: t('infJoin.name') }),
        nameInput,
        nameErr,
      ]),
      el('div', { class: 'field' }, [
        el('label', { class: 'field__label', for: 'ij-city', text: t('infJoin.city') }),
        cityInput,
        cityErr,
      ]),
      el('div', { class: 'field' }, [
        el('label', { class: 'field__label', for: 'ij-email', text: t('infJoin.email') }),
        emailInput,
        emailErr,
        el('p', { id: emailHelpId, class: 'field__hint', text: t('infJoin.emailHelp') }),
      ]),
    ]),
  ]);

  const dock = el('div', { class: 'dock' },
    el('div', { class: 'dock__inner' }, [
      el('button', { type: 'submit', form: formId, class: 'btn btn--primary', text: t('common.continue') }),
    ]));

  return { title: t('infJoin.title'), isForm: true, showDemoBar: true, tabs: null, content, dock };
}

export function renderInfJoinStep2(ctx) {
  const draft = store.getDraft('infJoin') || { name: '', city: '', email: '', type: '', followers: {} };
  draft.followers = { ...(draft.followers || {}) };
  const save = () => ctx.writeDraft('infJoin', draft);

  const typeErr = el('p', { id: 'ij2-type-err', class: 'field__err', role: 'alert' });
  const typeBtns = [];
  const typeWrap = el('div', {
    class: 'chip-wrap',
    role: 'group',
    'aria-labelledby': 'ij2-type-label',
    'aria-describedby': 'ij2-type-err',
  });
  for (const key of TYPES) {
    const btn = el('button', {
      type: 'button',
      class: 'chip',
      'aria-pressed': String(draft.type === key),
      text: t(`type.${key}`),
      onClick: () => {
        draft.type = key;
        save();
        for (const item of typeBtns) item.el.setAttribute('aria-pressed', String(item.key === key));
        typeErr.textContent = '';
      },
    });
    typeBtns.push({ el: btn, key });
    typeWrap.appendChild(btn);
  }

  const groupErr = el('p', { id: 'ij2-plat-err', class: 'field__err', role: 'alert' });
  const followerControls = {};
  const followerFields = PLATFORMS.map(platform => {
    const errEl = el('p', { id: `ij2-f-${platform}-err`, class: 'field__err', role: 'alert' });
    let val = String(draft.followers[platform] ?? '');
    const parsedVal = parseNumber(val);
    if (parsedVal !== null && val.trim() !== '') {
      const formatted = number(parsedVal);
      if (formatted !== val) {
        val = formatted;
        draft.followers[platform] = formatted;
        save();
      }
    }
    const input = el('input', {
      id: `ij2-f-${platform}`,
      name: `followers_${platform}`,
      type: 'text',
      inputmode: 'numeric',
      autocomplete: 'off',
      enterkeyhint: platform === 'youtube' ? 'done' : 'next',
      class: 'input',
      placeholder: t('infJoin.followersPh', { n: number(10000) }),
      value: val,
      onInput: (e) => {
        draft.followers[platform] = e.target.value;
        save();
        groupErr.textContent = '';
        if (errEl.textContent) {
          const raw = e.target.value.trim();
          if (!raw || !validate.followers(raw)) setFieldError(input, errEl, null);
        }
      },
    });
    followerControls[platform] = { input, errEl };
    return el('div', { class: 'field' }, [
      el('div', { class: 'field__head' }, [
        el('label', {
          class: 'field__label',
          for: `ij2-f-${platform}`,
          text: t('infJoin.followersOn', { platform: t(`platform.${platform}`) }),
        }),
        el('span', { class: 'field__hint', text: t('common.optional') }),
      ]),
      input,
      errEl,
    ]);
  });

  let submitting = false;
  const formId = 'inf-join-2';
  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    const eType = TYPES.includes(draft.type) ? null : 'err.choose';
    typeErr.textContent = eType ? t(eType) : '';

    const parsedFollowers = {};
    let firstBad = null;
    for (const platform of PLATFORMS) {
      const { input, errEl } = followerControls[platform];
      const raw = String(draft.followers[platform] ?? '').trim();
      if (!raw) {
        setFieldError(input, errEl, null);
        continue;
      }
      const err = validate.followers(raw);
      setFieldError(input, errEl, err);
      if (err && !firstBad) firstBad = input;
      if (!err) parsedFollowers[platform] = parseNumber(raw);
    }

    const hasOne = Object.keys(parsedFollowers).length > 0;
    groupErr.textContent = (!firstBad && !hasOne) ? t('err.onePlatform') : '';

    if (eType) { typeBtns[0].el.focus(); return; }
    if (firstBad) { firstBad.focus(); return; }
    if (!hasOne) { followerControls[PLATFORMS[0]].input.focus(); return; }

    submitting = true;
    store.createInfluencer({
      name: draft.name.trim(),
      city: draft.city.trim(),
      email: draft.email.trim(),
      type: draft.type,
      followers: parsedFollowers,
    });
    ctx.clearDraftSilent('infJoin');
    ctx.showToast(t('infJoin.welcome'), { persistNextNav: true });
    ctx.navigate('/influencer/find', null, { replace: true });
  };

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack('/influencer/join'),
      }, icon('back', 20)),
    ]),
    progressEl(2, 2),
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('infJoin.step2') }),
    ]),
    el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleSubmit }, [
      el('div', { class: 'field' }, [
        el('span', { id: 'ij2-type-label', class: 'field__label', text: t('infJoin.type') }),
        typeWrap,
        typeErr,
      ]),
      el('div', { class: 'field' }, [
        el('span', { class: 'field__label', text: t('infJoin.platforms') }),
        el('p', { class: 'field__hint', text: t('infJoin.platformsHelp') }),
        groupErr,
      ]),
      ...followerFields,
    ]),
  ]);

  const dock = el('div', { class: 'dock' },
    el('div', { class: 'dock__inner' }, [
      el('button', { type: 'submit', form: formId, class: 'btn btn--primary', text: t('infJoin.finish') }),
    ]));

  return { title: t('infJoin.step2'), isForm: true, showDemoBar: true, tabs: null, content, dock };
}

function activeFilterCount(filters) {
  let n = 0;
  if (filters.type) n++;
  if (filters.platform) n++;
  if (filters.minBudget != null) n++;
  if (filters.maxNeed != null) n++;
  if (filters.onlyFit) n++;
  return n;
}

export function renderInfFind(ctx) {
  const filters = ctx.getFilters();
  const count = activeFilterCount(filters);
  const items = store.announcements(filters);

  const filterBtn = el('button', {
    id: 'inf-filter-btn',
    type: 'button',
    class: `filter-btn ${count > 0 ? 'filter-btn--active' : ''}`,
    onClick: () => ctx.openSheet('filters'),
  }, [
    icon('sliders', 16),
    el('span', { text: t('find.filters') }),
    count > 0 ? el('span', { class: 'chip-count', text: String(count) }) : null,
  ]);

  const typeChips = [
    { value: null, label: t('find.all') },
    ...TYPES.map(k => ({ value: k, label: t(`type.${k}`) })),
  ];

  const scroller = el('div', {
    class: 'chip-scroller',
    role: 'group',
    'aria-label': t('post.type'),
    dataset: { scrollerKey: 'inf-type' },
  },
    typeChips.map(chip => el('button', {
      id: `inf-type-chip-${chip.value ?? 'all'}`,
      type: 'button',
      class: 'chip',
      'aria-pressed': String((filters.type ?? null) === chip.value),
      text: chip.label,
      onClick: () => {
        ctx.setFilters({ ...filters, type: chip.value });
      },
    })));

  let body;
  if (!items.length) {
    body = el('div', { class: 'empty-box' }, [
      el('h2', { class: 'empty-box__title', text: t('find.emptyTitle') }),
      el('p', { class: 'muted-copy', text: t('find.emptyText') }),
      el('button', {
        type: 'button',
        class: 'btn btn--primary',
        text: t('find.clear'),
        onClick: () => {
          ctx.setFilters({});
        },
      }),
    ]);
  } else {
    body = el('div', { class: 'ann-list' }, items.map((ann, idx) => {
      const fit = store.fit(ann.id);
      return el('article', { class: 'ann-item' }, [
        el('a', {
          class: 'ann-item__link',
          href: `#/influencer/a/${ann.id}`,
          onClick: (e) => {
            e.preventDefault();
            ctx.navigate(`/influencer/a/${ann.id}`);
          },
        }, [
          el('div', { class: 'ann-photo' }, photoEl(ann.photo, { eager: idx < 2 })),
          el('div', { class: 'ann-body' }, [
            el('div', { class: 'ann-brand', text: ann.brand.name }),
            el('h2', { class: 'ann-title', text: pick(ann.title) }),
            metaListEl([
              t('find.budgetShort', { x: money(ann.budget) }),
              t('find.minShort', { x: followers(ann.min) }),
              t(`platform.${ann.platform}`),
              t('find.byShort', { x: day(ann.deadline) }),
            ]),
          ]),
          fitStripEl(fit),
        ]),
      ]);
    }));
  }

  return {
    title: t('find.title'),
    showDemoBar: true,
    tabs: 'influencer',
    activeTab: 'find',
    content: el('div', {}, [
      el('div', { class: 'page-head' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('find.title') }),
        filterBtn,
      ]),
      scroller,
      body,
    ]),
  };
}

export function renderInfDetail(ctx, annId) {
  const ann = store.announcement(annId);
  if (!ann) return null;

  const fit = store.fit(ann.id);
  const myApp = store.myApplications().find(a => a.announcement.id === ann.id) || null;

  const extraBlocks = [];

  if (fit.state === 'low') {
    const [min, have] = followersPair(fit.min, fit.have);
    extraBlocks.push(el('div', { class: 'callout' }, [
      el('p', { class: 'callout__title', text: t('ann.lowTitle') }),
      el('p', {
        class: 'muted-copy',
        text: t('ann.lowText', {
          min,
          platform: t(`platform.${fit.platform}`),
          n: have,
        }),
      }),
    ]));
  } else if (fit.state === 'noPlatform') {
    extraBlocks.push(el('div', { class: 'callout' }, [
      el('p', { class: 'callout__title', text: t('ann.lowTitle') }),
      el('p', {
        class: 'muted-copy',
        text: t('ann.noPlatformText', { platform: t(`platform.${fit.platform}`) }),
      }),
    ]));
  }

  const acceptedBox = fit.state === 'accepted'
    ? el('div', { class: 'contact-box contact-box--pink' }, [
      el('p', { class: 'contact-box__status' }, [
        icon('check', 16),
        el('span', { text: t('fit.accepted') }),
      ]),
      el('p', { class: 'contact-box__note', text: t('apps.acceptedText', { brand: ann.brand.name }) }),
      el('span', { class: 'contact-box__label', text: t('app.contact') }),
      el('a', { class: 'contact-box__mail', href: mailtoHref(ann.brand.email), text: ann.brand.email }),
    ])
    : null;

  if (myApp) {
    const noteText = pick(myApp.note).trim();
    if (noteText) {
      extraBlocks.push(el('div', { class: 'callout' }, [
        el('span', { class: 'section-label', text: t('apps.yourNote') }),
        el('p', { class: 'body-copy', text: noteText }),
      ]));
    }
    if (myApp.status === 'pending') {
      extraBlocks.push(el('button', {
        id: `withdraw-${myApp.id}`,
        type: 'button',
        class: 'btn btn--secondary',
        text: t('apps.withdraw'),
        onClick: () => ctx.openSheet('withdraw', { id: myApp.id }),
      }));
    }
  }

  const content = el('div', {}, [
    el('div', { class: 'detail-hero' }, [
      photoEl(ann.photo, { eager: true }),
      el('button', {
        type: 'button',
        class: 'icon-btn icon-btn--float',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack('/influencer/find'),
      }, icon('back', 20)),
    ]),
    el('div', { class: 'detail-content' }, [
      el('div', { class: 'detail-head' }, [
        el('div', { class: 'ann-brand', text: ann.brand.name }),
        el('h1', { class: 'detail-title', tabindex: '-1', text: pick(ann.title) }),
      ]),
      acceptedBox,
      el('div', { class: 'facts-grid' }, [
        el('div', { class: 'fact' }, [
          el('span', { class: 'fact__val', text: money(ann.budget) }),
          el('span', { class: 'fact__label', text: t('detail.budget') }),
        ]),
        el('div', { class: 'fact' }, [
          el('span', { class: 'fact__val', text: followers(ann.min) }),
          el('span', { class: 'fact__label', text: t('detail.min') }),
          el('span', { class: 'fact__sub', text: t(`platform.${ann.platform}`) }),
        ]),
        el('div', { class: 'fact' }, [
          el('span', { class: 'fact__val', text: day(ann.deadline) }),
          el('span', { class: 'fact__label', text: t('detail.applyBy') }),
        ]),
      ]),
      el('section', {}, [
        el('h2', { class: 'section-label', text: t('ann.about') }),
        el('p', { class: 'body-copy', text: pick(ann.desc) }),
      ]),
      ...extraBlocks,
    ]),
  ]);

  let dockAction = null;
  if (fit.state === 'yes') {
    dockAction = el('button', {
      id: 'inf-apply-btn',
      type: 'button',
      class: 'btn btn--primary',
      text: t('ann.apply'),
      onClick: () => ctx.openSheet('apply'),
    });
  } else if (fit.state === 'low' || fit.state === 'noPlatform') {
    dockAction = el('button', {
      type: 'button',
      class: 'btn btn--secondary',
      text: t('ann.updateProfile'),
      onClick: () => {
        profileEditState = null;
        ctx.navigate('/influencer/profile/edit', { return: ann.id });
      },
    });
  }

  let dock = null;
  if (fit.state !== 'accepted') {
    const dockChildren = [fitStripEl(fit)];
    if (dockAction) {
      dockChildren.push(el('div', { class: 'dock__inner' }, [dockAction]));
    } else {
      dockChildren[0].style.paddingBottom = 'max(10px, env(safe-area-inset-bottom, 0px))';
    }
    dock = el('div', { class: 'dock dock--strip' }, dockChildren);
  }

  return {
    title: pick(ann.title),
    showDemoBar: true,
    tabs: null,
    content,
    dock,
  };
}

export function renderInfSent(ctx, annId) {
  const ann = store.announcement(annId);
  if (!ann) return null;

  const actions = [];
  if (!ctx.lockedRole) {
    actions.push(el('button', {
      type: 'button',
      class: 'btn btn--primary',
      text: t('apply.seeAsBrand'),
      onClick: () => {
        store.useBrandForDemo(ann.brand.id);
        ctx.navigate(`/brand/a/${ann.id}`);
      },
    }));
  }
  actions.push(el('button', {
    type: 'button',
    class: ctx.lockedRole ? 'btn btn--primary' : 'btn btn--secondary',
    text: t('apply.seeMine'),
    onClick: () => ctx.navigate('/influencer/applications'),
  }));

  const content = el('div', { class: 'state-screen' }, [
    el('span', { class: 'state-badge', 'aria-hidden': 'true' }, icon('check', 24)),
    el('h1', { class: 'page-title', tabindex: '-1', text: t('apply.sent') }),
    el('p', { class: 'muted-copy', text: t('apply.sentText', { brand: ann.brand.name }) }),
    el('div', { class: 'preview-box' }, [
      el('div', { class: 'ann-body' }, [
        el('div', { class: 'ann-brand', text: ann.brand.name }),
        el('div', { class: 'ann-title', text: pick(ann.title) }),
      ]),
      fitStripEl(store.fit(ann.id)),
    ]),
    el('div', { class: 'stack-actions' }, actions),
  ]);

  return {
    title: t('apply.sent'),
    showDemoBar: true,
    tabs: 'influencer',
    activeTab: 'applications',
    content,
  };
}

export function renderInfApplications(ctx, { isFreshVisit = false } = {}) {
  const list = store.myApplications();
  if (isFreshVisit) unseenAppsSnapshot = new Set();
  // Rows stay marked as new until the screen is left, also answers that arrive while it is open.
  const arrived = list.filter(a => a.status !== 'pending' && !a.seenByInfluencer);
  if (arrived.length) {
    for (const app of arrived) unseenAppsSnapshot.add(app.id);
    ctx.silentStore(() => store.markInfluencerSeen());
  }

  let body;
  if (!list.length) {
    body = el('div', { class: 'empty-box' }, [
      el('h2', { class: 'empty-box__title', text: t('apps.emptyTitle') }),
      el('p', { class: 'muted-copy', text: t('apps.emptyText') }),
      el('button', {
        type: 'button',
        class: 'btn btn--primary',
        text: t('apps.browse'),
        onClick: () => ctx.navigate('/influencer/find'),
      }),
    ]);
  } else {
    body = el('div', { class: 'app-list' }, list.map((app) => {
      const ann = app.announcement;
      const isUnseen = app.status !== 'pending' && unseenAppsSnapshot.has(app.id);
      const statusText = app.status === 'accepted'
        ? t('apps.accepted')
        : app.status === 'declined'
          ? t('apps.declined')
          : t('apps.waiting');

      const rows = [
        el('a', {
          class: 'app-row__head',
          href: `#/influencer/a/${ann.id}`,
          onClick: (e) => {
            e.preventDefault();
            ctx.navigate(`/influencer/a/${ann.id}`);
          },
        }, [
          el('div', { class: 'app-thumb' }, photoEl(ann.photo)),
          el('div', { class: 'app-row__meta' }, [
            el('div', { class: 'ann-brand', text: ann.brand.name }),
            el('h2', { class: 'app-row__title', text: pick(ann.title) }),
            el('div', { class: 'app-row__status' }, [
              el('span', {
                class: `pill ${app.status === 'accepted' ? 'pill--pink' : 'pill--stone'}`,
                text: statusText,
              }),
              isUnseen ? el('span', { class: 'pill pill--pink', text: t('common.new') }) : null,
            ]),
          ]),
        ]),
      ];

      if (app.status === 'accepted') {
        rows.push(el('div', { class: 'contact-box contact-box--pink' }, [
          el('p', { class: 'callout__title', text: t('apps.acceptedText', { brand: ann.brand.name }) }),
          el('span', { class: 'contact-box__label', text: t('app.contact') }),
          el('a', { class: 'contact-box__mail', href: mailtoHref(ann.brand.email), text: ann.brand.email }),
        ]));
      }

      const noteText = pick(app.note).trim();
      if (noteText) {
        rows.push(el('div', {}, [
          el('p', { class: 'field__hint', text: t('apps.yourNote') }),
          el('p', { class: 'body-copy', text: noteText }),
        ]));
      }

      if (app.status === 'pending') {
        rows.push(el('div', { class: 'inline-actions' }, [
          el('button', {
            id: `withdraw-${app.id}`,
            type: 'button',
            class: 'btn-link',
            text: t('apps.withdraw'),
            onClick: () => ctx.openSheet('withdraw', { id: app.id }),
          }),
        ]));
      }

      return el('article', { class: 'app-row' }, rows);
    }));
  }

  return {
    title: t('apps.title'),
    showDemoBar: true,
    tabs: 'influencer',
    activeTab: 'applications',
    content: el('div', {}, [
      el('div', { class: 'page-head' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('apps.title') }),
      ]),
      body,
    ]),
  };
}

export function renderInfProfile(ctx) {
  const inf = store.getInfluencer();
  if (!inf) return null;

  const followerPairs = orderedFollowerPairs(inf.followers);

  const content = el('div', {}, [
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('profile.title') }),
    ]),
    el('div', { class: 'profile-head' }, [
      avatarEl(inf, { large: true, pink: true }),
      el('div', { class: 'applicant-info' }, [
        el('div', { class: 'ann-title', text: inf.name }),
        metaListEl([t(`type.${inf.type}`), inf.city]),
        el('div', { class: 'profile-head__plan' }, [
          el('span', { class: 'pill pill--stone', text: t('profile.free') }),
        ]),
      ]),
    ]),
    el('section', { class: 'profile-section' }, [
      el('h2', { class: 'section-label', text: t('profile.followers') }),
      el('dl', { class: 'kv-list' }, followerPairs.map(pair => el('div', { class: 'kv-row' }, [
        el('dt', { class: 'kv-row__k', text: t(`platform.${pair.platform}`) }),
        el('dd', { class: 'kv-row__v', text: number(pair.count) }),
      ]))),
      el('p', { class: 'muted-copy', text: t('profile.statement') }),
    ]),
    el('section', { class: 'profile-section' }, [
      el('dl', { class: 'kv-list' }, [
        el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('infJoin.type') }),
          el('dd', { class: 'kv-row__v', text: t(`type.${inf.type}`) }),
        ]),
        el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('infJoin.city') }),
          el('dd', { class: 'kv-row__v', text: inf.city }),
        ]),
        el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('infJoin.email') }),
          el('dd', { class: 'kv-row__v', text: inf.email }),
        ]),
      ]),
      el('button', {
        type: 'button',
        class: 'btn btn--secondary',
        text: t('profile.edit'),
        onClick: () => {
          profileEditState = null;
          ctx.navigate('/influencer/profile/edit');
        },
      }),
    ]),
  ]);

  return {
    title: t('profile.title'),
    showDemoBar: true,
    tabs: 'influencer',
    activeTab: 'profile',
    content,
  };
}

export function renderInfProfileEdit(ctx, returnAnnId) {
  const inf = store.getInfluencer();
  if (!inf) return null;

  if (profileEditState?.id !== inf.id) {
    profileEditState = {
      id: inf.id,
      name: inf.name,
      city: inf.city,
      email: inf.email,
      type: inf.type,
      followers: Object.fromEntries(PLATFORMS.map(p => [
        p,
        Number.isSafeInteger(inf.followers[p]) ? number(inf.followers[p]) : '',
      ])),
    };
  }
  const draft = profileEditState;

  const nameErr = el('p', { id: 'pe-name-err', class: 'field__err', role: 'alert' });
  const nameInput = el('input', {
    id: 'pe-name',
    name: 'name',
    type: 'text',
    class: 'input',
    autocomplete: 'name',
    enterkeyhint: 'next',
    value: draft.name,
    onInput: (e) => {
      draft.name = e.target.value;
      if (nameErr.textContent && !validate.name(draft.name)) setFieldError(nameInput, nameErr, null);
    },
  });

  const cityErr = el('p', { id: 'pe-city-err', class: 'field__err', role: 'alert' });
  const cityInput = el('input', {
    id: 'pe-city',
    name: 'city',
    type: 'text',
    class: 'input',
    autocomplete: 'address-level2',
    enterkeyhint: 'next',
    value: draft.city,
    onInput: (e) => {
      draft.city = e.target.value;
      if (cityErr.textContent && !validate.city(draft.city)) setFieldError(cityInput, cityErr, null);
    },
  });

  const emailErr = el('p', { id: 'pe-email-err', class: 'field__err', role: 'alert' });
  const emailInput = el('input', {
    id: 'pe-email',
    name: 'email',
    type: 'email',
    inputmode: 'email',
    class: 'input',
    autocomplete: 'email',
    spellcheck: 'false',
    autocapitalize: 'none',
    enterkeyhint: 'next',
    value: draft.email,
    onInput: (e) => {
      draft.email = e.target.value;
      if (emailErr.textContent && !validate.email(draft.email)) setFieldError(emailInput, emailErr, null);
    },
  });

  const typeErr = el('p', { id: 'pe-type-err', class: 'field__err', role: 'alert' });
  const typeBtns = [];
  const typeWrap = el('div', {
    class: 'chip-wrap',
    role: 'group',
    'aria-labelledby': 'pe-type-label',
    'aria-describedby': 'pe-type-err',
  });
  for (const key of TYPES) {
    const btn = el('button', {
      type: 'button',
      class: 'chip',
      'aria-pressed': String(draft.type === key),
      text: t(`type.${key}`),
      onClick: () => {
        draft.type = key;
        for (const item of typeBtns) item.el.setAttribute('aria-pressed', String(item.key === key));
        typeErr.textContent = '';
      },
    });
    typeBtns.push({ el: btn, key });
    typeWrap.appendChild(btn);
  }

  const groupErr = el('p', { id: 'pe-plat-err', class: 'field__err', role: 'alert' });
  const followerControls = {};
  const followerFields = PLATFORMS.map(platform => {
    const errEl = el('p', { id: `pe-f-${platform}-err`, class: 'field__err', role: 'alert' });
    let val = String(draft.followers[platform] ?? '');
    const parsedVal = parseNumber(val);
    if (parsedVal !== null && val.trim() !== '') {
      const formatted = number(parsedVal);
      if (formatted !== val) {
        val = formatted;
        draft.followers[platform] = formatted;
      }
    }
    const input = el('input', {
      id: `pe-f-${platform}`,
      name: `followers_${platform}`,
      type: 'text',
      inputmode: 'numeric',
      autocomplete: 'off',
      enterkeyhint: platform === 'youtube' ? 'done' : 'next',
      class: 'input',
      placeholder: t('infJoin.followersPh', { n: number(10000) }),
      value: val,
      onInput: (e) => {
        draft.followers[platform] = e.target.value;
        groupErr.textContent = '';
        if (errEl.textContent) {
          const raw = e.target.value.trim();
          if (!raw || !validate.followers(raw)) setFieldError(input, errEl, null);
        }
      },
    });
    followerControls[platform] = { input, errEl };
    return el('div', { class: 'field' }, [
      el('div', { class: 'field__head' }, [
        el('label', {
          class: 'field__label',
          for: `pe-f-${platform}`,
          text: t('infJoin.followersOn', { platform: t(`platform.${platform}`) }),
        }),
        el('span', { class: 'field__hint', text: t('common.optional') }),
      ]),
      input,
      errEl,
    ]);
  });

  let submitting = false;
  const formId = 'profile-edit-form';
  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    const eName = validate.name(draft.name);
    const eCity = validate.city(draft.city);
    const eEmail = validate.email(draft.email);
    const eType = TYPES.includes(draft.type) ? null : 'err.choose';

    setFieldError(nameInput, nameErr, eName, { max: 60 });
    setFieldError(cityInput, cityErr, eCity, { max: 60 });
    setFieldError(emailInput, emailErr, eEmail);
    typeErr.textContent = eType ? t(eType) : '';

    const parsedFollowers = {};
    let firstBad = null;
    for (const platform of PLATFORMS) {
      const { input, errEl } = followerControls[platform];
      const raw = String(draft.followers[platform] ?? '').trim();
      if (!raw) {
        setFieldError(input, errEl, null);
        continue;
      }
      const err = validate.followers(raw);
      setFieldError(input, errEl, err);
      if (err && !firstBad) firstBad = input;
      if (!err) parsedFollowers[platform] = parseNumber(raw);
    }

    const hasOne = Object.keys(parsedFollowers).length > 0;
    groupErr.textContent = (!firstBad && !hasOne) ? t('err.onePlatform') : '';

    if (eName) { nameInput.focus(); return; }
    if (eCity) { cityInput.focus(); return; }
    if (eEmail) { emailInput.focus(); return; }
    if (eType) { typeBtns[0].el.focus(); return; }
    if (firstBad) { firstBad.focus(); return; }
    if (!hasOne) { followerControls[PLATFORMS[0]].input.focus(); return; }

    submitting = true;
    store.updateInfluencer({
      name: draft.name.trim(),
      city: draft.city.trim(),
      email: draft.email.trim(),
      type: draft.type,
      followers: parsedFollowers,
    });
    profileEditState = null;
    ctx.showToast(t('profile.saved'), { persistNextNav: true });
    ctx.returnTo(returnAnnId && store.announcement(returnAnnId)
      ? `/influencer/a/${returnAnnId}`
      : '/influencer/profile');
  };

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => {
          profileEditState = null;
          ctx.goBack(returnAnnId ? `/influencer/a/${returnAnnId}` : '/influencer/profile');
        },
      }, icon('back', 20)),
    ]),
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('profile.edit') }),
    ]),
    el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleSubmit }, [
      el('div', { class: 'field' }, [
        el('label', { class: 'field__label', for: 'pe-name', text: t('infJoin.name') }),
        nameInput,
        nameErr,
      ]),
      el('div', { class: 'field' }, [
        el('label', { class: 'field__label', for: 'pe-city', text: t('infJoin.city') }),
        cityInput,
        cityErr,
      ]),
      el('div', { class: 'field' }, [
        el('label', { class: 'field__label', for: 'pe-email', text: t('infJoin.email') }),
        emailInput,
        emailErr,
      ]),
      el('div', { class: 'field' }, [
        el('span', { id: 'pe-type-label', class: 'field__label', text: t('infJoin.type') }),
        typeWrap,
        typeErr,
      ]),
      el('div', { class: 'field' }, [
        el('span', { class: 'field__label', text: t('infJoin.platforms') }),
        el('p', { class: 'field__hint', text: t('infJoin.platformsHelp') }),
        groupErr,
      ]),
      ...followerFields,
    ]),
  ]);

  const dock = el('div', { class: 'dock' },
    el('div', { class: 'dock__inner' }, [
      el('button', { type: 'submit', form: formId, class: 'btn btn--primary', text: t('common.save') }),
    ]));

  return { title: t('profile.edit'), isForm: true, showDemoBar: true, tabs: null, content, dock };
}
