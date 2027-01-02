import { openChatLink } from './chat.js';
import { annSectionEl, linksSectionEl, postsSectionEl, rewardEl, shareBtnEl } from '../cards.js';
import { TYPES } from '../config.js';
import { cityName, day, followers, number, pick, t, tn } from '../i18n.js';
import * as store from '../store.js';
import * as validate from '../validate.js';
import { goTo, otherLinksField, photoField, socialLinksField, topicField } from '../fields.js';
import { icon } from '../icons.js';
import {
  avatarEl, el, isExpired, metaListEl, orderedFollowerPairs, otherLinksEl, photoEl, profileLinkEl,
  setFieldError,
} from '../ui.js';

const applicantFilterByAnn = new Map();
const unseenSnapshotByAnn = new Map();
let brandEditState = null;
// The list keeps its "new" marks while an applicant's profile is open.
let profileOpenedFrom = null;
let planChoice = { brandId: null, key: 'monthly' };

export function clearBrandUiState() {
  applicantFilterByAnn.clear();
  unseenSnapshotByAnn.clear();
  brandEditState = null;
  profileOpenedFrom = null;
  planChoice = { brandId: null, key: 'monthly' };
}

export function renderBrandJoin(ctx, { edit = false } = {}) {
  const existing = edit ? store.getBrand() : null;
  if (brandEditState?.id !== existing?.id) brandEditState = null; // typed for another account
  // Back from the membership step: the own brand is already saved, so the form goes on with that record.
  const open = store.getBrand();
  const unfinished = !edit && open && !open.plan && open.id === store.getOwnBrand()?.id ? open : null;
  const draftKey = unfinished ? `brandJoin:${unfinished.id}` : 'brandJoin';
  const source = existing || unfinished;
  const saved = {
    name: source?.name || '',
    types: [...source?.types || []],
    city: source?.city || '',
    email: source?.email || '',
    links: { ...source?.links },
    other: [...source?.other || []],
    photo: source?.photo || '',
    avatar: source?.avatar || '',
  };
  const draft = edit
    ? (brandEditState || { id: existing?.id, ...saved })
    : (store.getDraft(draftKey) || saved);

  // Drafts left from before may miss the newer fields.
  draft.types = TYPES.filter(type => Array.isArray(draft.types) && draft.types.includes(type));
  draft.links = { ...draft.links };
  draft.other = (Array.isArray(draft.other) ? draft.other : []).filter(value => typeof value === 'string');
  draft.photo = store.isPhoto(draft.photo) ? draft.photo : '';
  draft.avatar = source?.avatar && draft.avatar === source.avatar ? source.avatar : '';

  if (edit) brandEditState = { ...draft };

  const saveLocal = () => {
    if (edit) brandEditState = { ...draft };
    else ctx.writeDraft(draftKey, draft);
  };

  const nameErr = el('p', { id: 'bj-name-err', class: 'field__err', role: 'alert' });
  const nameInput = el('input', {
    id: 'bj-name',
    name: 'organization',
    type: 'text',
    class: 'input',
    autocomplete: 'organization',
    enterkeyhint: 'next',
    placeholder: t('brandJoin.namePh'),
    value: draft.name || '',
    onInput: (e) => {
      draft.name = e.target.value;
      saveLocal();
      if (nameErr.textContent && !validate.name(draft.name)) setFieldError(nameInput, nameErr, null);
    },
  });

  const cityErr = el('p', { id: 'bj-city-err', class: 'field__err', role: 'alert' });
  const cityInput = el('input', {
    id: 'bj-city',
    name: 'city',
    type: 'text',
    class: 'input',
    autocomplete: 'address-level2',
    enterkeyhint: 'next',
    value: draft.city || '',
    onInput: (e) => {
      draft.city = e.target.value;
      saveLocal();
      if (cityErr.textContent && !validate.city(draft.city)) setFieldError(cityInput, cityErr, null);
    },
  });

  const emailHelpId = 'bj-email-help';
  const emailErr = el('p', { id: 'bj-email-err', class: 'field__err', role: 'alert' });
  const emailInput = el('input', {
    id: 'bj-email',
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
      saveLocal();
      if (emailErr.textContent && !validate.email(draft.email)) setFieldError(emailInput, emailErr, null);
    },
  });

  const topics = topicField('bj-sector', t('brandJoin.sector'), draft, saveLocal);
  const photo = photoField('bj', t('photo.brandLabel'), draft, saveLocal);
  const socials = socialLinksField('bj', draft, saveLocal, source?.sample);
  const others = otherLinksField('bj', draft, saveLocal);

  let submitting = false;
  const formId = 'brand-join-form';
  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting || photo.busy()) return;

    const eName = validate.name(draft.name);
    const eCity = validate.city(draft.city);
    const eEmail = validate.email(draft.email);

    setFieldError(nameInput, nameErr, eName, { max: 60 });
    const badTopic = topics.check();
    setFieldError(cityInput, cityErr, eCity, { max: 60 });
    setFieldError(emailInput, emailErr, eEmail);
    const { links, bad } = socials.check();
    const { other, bad: badOther } = others.check();

    if (eName) { goTo({ control: nameInput, errEl: nameErr }); return; }
    if (badTopic) { goTo(badTopic); return; }
    if (eCity) { goTo({ control: cityInput, errEl: cityErr }); return; }
    if (eEmail) { goTo({ control: emailInput, errEl: emailErr }); return; }
    if (bad) { goTo(bad); return; }
    if (badOther) { goTo(badOther); return; }

    submitting = true;
    const details = {
      name: draft.name.trim(),
      types: draft.types,
      city: draft.city.trim(),
      email: draft.email.trim(),
      links,
      other,
      photo: draft.photo,
      avatar: draft.avatar,
    };
    if (edit) {
      store.updateBrand(details);
      brandEditState = null;
      ctx.showToast(t('account.saved'), { persistNextNav: true });
      ctx.returnAfterSave('/brand/account');
    } else {
      if (unfinished) store.updateBrand(details);
      else store.createBrand(details);
      ctx.clearDraftSilent(draftKey);
      ctx.navigate('/brand/join/plan');
    }
  };

  const fields = [
    !edit ? el('button', {
      type: 'button',
      class: 'shortcut-card',
      onClick: () => {
        ctx.silentStore(store.useSampleBrand);
        ctx.clearDraftSilent(draftKey);
        ctx.navigate('/brand/home', null, { replace: true });
      },
    }, [
      el('div', {}, [
        el('div', { class: 'shortcut-card__title', text: t('brandJoin.sample') }),
        el('div', { class: 'shortcut-card__sub', text: t('brandJoin.sampleSub') }),
      ]),
      icon('chevronRight', 20),
    ]) : null,
    edit ? photo.node : null,
    el('div', { class: 'field' }, [
      el('label', { class: 'field__label', for: 'bj-name', text: t('brandJoin.name') }),
      nameInput,
      nameErr,
    ]),
    topics.node,
    el('div', { class: 'field' }, [
      el('label', { class: 'field__label', for: 'bj-city', text: t('brandJoin.city') }),
      cityInput,
      cityErr,
    ]),
    el('div', { class: 'field' }, [
      el('label', { class: 'field__label', for: 'bj-email', text: t('brandJoin.email') }),
      emailInput,
      emailErr,
      el('p', { id: emailHelpId, class: 'field__hint', text: t('brandJoin.emailHelp') }),
    ]),
    edit ? null : photo.node,
    ...socials.nodes,
    others.node,
  ];

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack(edit ? '/brand/account' : '/'),
      }, icon('back', 20)),
    ]),
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: edit ? t('account.edit') : t('brandJoin.title') }),
    ]),
    el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleSubmit }, fields),
  ]);

  const dock = el('div', { class: 'dock' },
    el('div', { class: 'dock__inner' }, [
      el('button', {
        type: 'submit',
        form: formId,
        class: 'btn btn--primary',
        text: edit ? t('common.save') : t('common.continue'),
      }),
    ]));

  return {
    title: edit ? t('account.edit') : t('brandJoin.title'),
    isForm: true,
    showDemoBar: true,
    tabs: null,
    content,
    dock,
  };
}

export function renderBrandPlan(ctx, { isFreshVisit = false } = {}) {
  const brand = store.getBrand();
  const isChange = store.hasMembership();
  // A redraw, for example in another language, keeps what is picked on the screen.
  if (isFreshVisit || planChoice.brandId !== brand.id) {
    planChoice = { brandId: brand.id, key: brand.plan || 'monthly' };
  }

  const cards = [];
  const planList = el('div', { class: 'plan-list', role: 'radiogroup', 'aria-label': t('plan.title') });
  for (const key of ['monthly', 'yearly']) {
    const card = el('button', {
      type: 'button',
      class: 'plan-card',
      role: 'radio',
      'aria-checked': String(planChoice.key === key),
      onClick: () => {
        planChoice.key = key;
        for (const item of cards) item.el.setAttribute('aria-checked', String(item.key === key));
      },
    }, [
      el('span', { class: 'plan-card__name', text: t(`plan.${key}`) }),
      el('span', { class: 'plan-card__price', text: t('plan.price') }),
    ]);
    cards.push({ el: card, key });
    planList.appendChild(card);
  }

  let busy = false;
  const submit = () => {
    if (busy) return;
    busy = true;
    ctx.silentStore(() => store.setPlan(planChoice.key));
    if (isChange) {
      ctx.showToast(t('account.changed'), { persistNextNav: true });
      ctx.returnAfterSave('/brand/account');
    } else {
      ctx.showToast(t('plan.welcome'), { persistNextNav: true });
      ctx.navigate('/brand/account', null, { replace: true }); // the profile comes first, announcements when they want
    }
  };

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack(isChange ? '/brand/account' : '/brand/join'),
      }, icon('back', 20)),
    ]),
    el('div', { class: 'page-head' }, [
      el('div', {}, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('plan.title') }),
        el('p', { class: 'page-sub', text: t('plan.text') }),
      ]),
    ]),
    el('div', { class: 'form-body' }, [
      planList,
      el('ul', { class: 'check-list' }, ['plan.f1', 'plan.f2', 'plan.f3'].map(k =>
        el('li', { class: 'check-list__item' }, [icon('check', 18), el('span', { text: t(k) })]))),
      el('p', { class: 'muted-copy', text: t('plan.note') }),
    ]),
  ]);

  const dock = el('div', { class: 'dock' },
    el('div', { class: 'dock__inner' }, [
      el('button', {
        type: 'button',
        class: 'btn btn--primary',
        text: isChange ? t('common.save') : t('plan.start'),
        onClick: submit,
      }),
    ]));

  return {
    title: t('plan.title'),
    isForm: true,
    showDemoBar: true,
    tabs: null,
    content,
    dock,
  };
}

export function renderBrandMine(ctx) {
  const list = store.myAnnouncements();

  const header = el('div', { class: `page-head ${list.length ? 'page-head--stack' : ''}`.trim() }, [
    el('h1', { class: 'page-title', tabindex: '-1', text: t('mine.title') }),
    list.length ? el('button', {
      type: 'button',
      class: 'btn btn--primary btn--inline',
      text: t('mine.post'),
      onClick: () => {
        ctx.clearJustPosted();
        ctx.navigate('/brand/new/1');
      },
    }) : null,
  ]);

  let body;
  if (!list.length) {
    body = el('div', { class: 'empty-box' }, [
      el('h2', { class: 'empty-box__title', text: t('mine.emptyTitle') }),
      el('p', { class: 'muted-copy', text: t('mine.emptyText') }),
      el('button', {
        type: 'button',
        class: 'btn btn--primary',
        text: t('mine.post'),
        onClick: () => {
          ctx.clearJustPosted();
          ctx.navigate('/brand/new/1');
        },
      }),
    ]);
  } else {
    body = el('div', { class: 'ann-list' }, list.map((ann, idx) => {
      const counts = ann.counts;
      const pills = [
        el('span', { class: 'muted-copy num', text: tn('mine.count', counts.total) }),
      ];
      if (counts.unseen > 0) {
        pills.push(el('span', { class: 'pill pill--pink', text: tn('mine.new', counts.unseen) }));
      }
      if (!ann.open) {
        pills.push(el('span', { class: 'pill pill--stone', text: t('mine.closed') }));
      }

      return el('article', { class: 'ann-item' }, [
        el('a', {
          class: 'ann-item__link',
          href: `#/brand/a/${ann.id}`,
          onClick: (e) => {
            e.preventDefault();
            ctx.navigate(`/brand/a/${ann.id}`);
          },
        }, [
          el('div', { class: 'ann-photo' }, photoEl(ann.photo, { eager: idx < 2 })),
          el('div', { class: 'ann-body' }, [
            el('h2', { class: 'ann-title', text: pick(ann.title) }),
            rewardEl(ann),
            metaListEl([
              t('find.minShort', { x: followers(ann.min) }),
              t(`platform.${ann.platform}`),
              t('find.byShort', { x: day(ann.deadline) }),
              ...ann.types.map(type => t(`type.${type}`)),
            ]),
          ]),
          el('div', { class: 'mine-meta' }, pills),
        ]),
      ]);
    }));
  }

  return {
    title: t('mine.title'),
    showDemoBar: true,
    tabs: 'brand',
    activeTab: 'announcements',
    content: el('div', {}, [header, body]),
  };
}

export function renderBrandPosted(ctx, annId) {
  const ann = store.announcement(annId);
  if (!ann) return null;

  const actions = [];
  if (!ctx.lockedRole) {
    actions.push(el('button', {
      type: 'button',
      class: 'btn btn--primary',
      text: t('post.seeAsInfluencer'),
      onClick: () => {
        if (!store.getInfluencer() || store.isUntouched('influencer')) store.useSampleInfluencer();
        ctx.navigate(`/influencer/a/${ann.id}`);
      },
    }));
  }
  actions.push(el('button', {
    type: 'button',
    class: ctx.lockedRole ? 'btn btn--primary' : 'btn btn--secondary',
    text: t('post.seeIt'),
    onClick: () => ctx.navigate(`/brand/a/${ann.id}`),
  }));
  actions.push(el('button', {
    type: 'button',
    class: 'btn btn--secondary',
    text: t('post.another'),
    onClick: () => {
      ctx.clearJustPosted();
      ctx.navigate('/brand/new/1');
    },
  }));

  const preview = el('div', { class: 'preview-box' }, [
    el('div', { class: 'ann-photo' }, photoEl(ann.photo, { eager: true })),
    el('div', { class: 'ann-body' }, [
      el('div', { class: 'ann-brand', text: ann.brand.name }),
      el('div', { class: 'ann-title', text: pick(ann.title) }),
      rewardEl(ann),
      metaListEl([
        t('find.minShort', { x: followers(ann.min) }),
        t(`platform.${ann.platform}`),
        t('find.byShort', { x: day(ann.deadline) }),
        ...ann.types.map(type => t(`type.${type}`)),
      ]),
    ]),
  ]);

  const content = el('div', { class: 'state-screen state-screen--posted' }, [
    el('span', { class: 'state-badge', 'aria-hidden': 'true' }, icon('check', 24)),
    el('h1', { class: 'page-title', tabindex: '-1', text: t('post.published') }),
    el('p', { class: 'muted-copy', text: t('post.publishedText') }),
    preview,
    el('div', { class: 'stack-actions' }, actions),
  ]);

  return {
    title: t('post.published'),
    showDemoBar: true,
    tabs: 'brand',
    activeTab: 'announcements',
    content,
  };
}

let changingDecisionAppId = null;

// Accept, decline and what follows them, on the applicant's card and on the profile page.
function decisionRows(ctx, ann, app) {
  const inf = app.influencer;
  const rows = [];
  const isEditing = changingDecisionAppId === app.id;

  // After a key press the focus stays with this applicant. Where a filter takes the row away it goes to the next
  // one's profile, or to the one before: on their buttons a second press would decide about somebody else.
  const buttonId = (name) => `app-${name}-${app.id}`;
  const focusNear = (e, names, others = []) => {
    if (!e.detail) ctx.focusFirst([...names.map(buttonId), ...others]);
  };
  const otherRows = () => {
    const ids = [...document.querySelectorAll('.applicant-top')].map(node => node.id);
    const at = ids.indexOf(buttonId('profile'));
    return [...ids.slice(at + 1), ...ids.slice(0, Math.max(at, 0)).reverse(), `brand-app-chip-${applicantFilterByAnn.get(ann.id) || 'all'}`];
  };

  const decide = (e, status) => {
    ctx.holdTaps();
    const prev = app.status;
    const others = otherRows();
    changingDecisionAppId = null;
    if (!store.setStatus(app.id, status)) {
      ctx.rerenderCurrent(); // same decision again: only the buttons close
      focusNear(e, ['change']);
      return;
    }
    const toastKey = status === 'accepted' ? 'app.acceptedToast' : 'app.declinedToast';
    ctx.showToast(t(toastKey, { name: inf.name }), {
      actionLabel: t('common.undo'),
      onAction: (event) => {
        store.setStatus(app.id, prev, status);
        ctx.rerenderCurrent();
        focusNear(event, prev === 'pending' ? [status] : ['change', prev], others);
      },
      onClose: event => focusNear(event, ['change', status], others),
    });
    focusNear(e, ['change'], others);
  };
  const change = el('button', {
    id: buttonId('change'),
    type: 'button',
    class: 'btn-link',
    text: t('app.change'),
    onClick: (e) => {
      changingDecisionAppId = app.id;
      ctx.rerenderCurrent();
      focusNear(e, [app.status]);
    },
  });
  const seeAsInfluencer = !ctx.lockedRole ? el('button', {
    type: 'button',
    class: 'btn-link',
    text: t('app.seeAsInfluencer'),
    onClick: () => {
      store.useInfluencerForDemo(inf.id);
      ctx.navigate(`/influencer/a/${ann.id}`);
    },
  }) : null;

  if (app.status === 'pending' || isEditing) {
    rows.push(el('div', { class: 'btn-row' }, [
      el('button', {
        id: buttonId('declined'),
        type: 'button',
        class: 'btn btn--secondary btn--inline',
        text: t('app.decline'),
        onClick: e => decide(e, 'declined'),
      }),
      el('button', {
        id: buttonId('accepted'),
        type: 'button',
        class: 'btn btn--primary btn--inline',
        text: t('app.accept'),
        onClick: e => decide(e, 'accepted'),
      }),
    ]));
    if (isEditing) {
      rows.push(el('button', {
        type: 'button',
        class: 'btn-link',
        text: t('common.cancel'),
        onClick: (e) => {
          changingDecisionAppId = null;
          ctx.rerenderCurrent();
          focusNear(e, ['change']);
        },
      }));
    }
  } else if (app.status === 'accepted') {
    rows.push(el('div', { class: 'contact-box contact-box--pink' }, [
      el('span', { class: 'contact-box__label', text: t('app.acceptedBy', { name: inf.name }) }),
      openChatLink(ctx, 'brand', app.id),
    ]));
    rows.push(el('div', { class: 'inline-actions' }, [change, seeAsInfluencer]));
  } else if (app.status === 'declined') {
    rows.push(el('div', { class: 'contact-box' }, [
      el('span', { class: 'contact-box__label', text: t('app.declinedBy', { name: inf.name }) }),
    ]));
    rows.push(el('div', { class: 'inline-actions' }, [change, seeAsInfluencer]));
  }
  return rows;
}

export function renderBrandDetail(ctx, annId, { isFreshVisit = false } = {}) {
  const ann = store.announcement(annId);
  if (!ann || !ann.own) return null;

  const apps = store.applicationsFor(ann.id);
  if (isFreshVisit) {
    changingDecisionAppId = null;
    if (profileOpenedFrom !== ann.id) unseenSnapshotByAnn.delete(ann.id);
    profileOpenedFrom = null;
  }
  // Rows stay marked as new until the screen is left, also those that arrive while it is open.
  const unseenIds = unseenSnapshotByAnn.get(ann.id) || new Set();
  unseenSnapshotByAnn.set(ann.id, unseenIds);
  const arrived = apps.filter(a => !a.seenByBrand);
  if (arrived.length) {
    for (const app of arrived) unseenIds.add(app.id);
    ctx.silentStore(() => store.markBrandSeen(ann.id));
  }

  const counts = {
    all: apps.length,
    pending: apps.filter(a => a.status === 'pending').length,
    accepted: apps.filter(a => a.status === 'accepted').length,
    declined: apps.filter(a => a.status === 'declined').length,
  };
  const currentFilter = applicantFilterByAnn.get(ann.id) || 'all';
  const filteredApps = currentFilter === 'all' ? apps : apps.filter(a => a.status === currentFilter);

  const filterChips = [
    { key: 'all', label: t('find.all'), count: counts.all },
    { key: 'pending', label: t('detail.waiting'), count: counts.pending },
    { key: 'accepted', label: t('detail.accepted'), count: counts.accepted },
    { key: 'declined', label: t('detail.declined'), count: counts.declined },
  ];

  const renderApplicantRow = (app) => {
    const inf = app.influencer;
    const noteText = pick(app.note).trim();
    const isUnseen = unseenIds.has(app.id);
    const followerPairs = orderedFollowerPairs(inf.followers, ann.platform);

    const profilePath = `/brand/a/${ann.id}/p/${app.id}`;

    const rows = [
      el('a', {
        id: `app-profile-${app.id}`,
        class: 'applicant-top',
        href: `#${profilePath}`,
        onClick: (e) => {
          e.preventDefault();
          profileOpenedFrom = ann.id;
          ctx.navigate(profilePath);
        },
      }, [
        avatarEl(inf, { pink: true }),
        el('div', { class: 'applicant-info' }, [
          el('div', { class: 'applicant-name-row' }, [
            el('span', { class: 'applicant-name', text: inf.name }),
            isUnseen ? el('span', { class: 'pill pill--pink', text: t('common.new') }) : null,
          ]),
          metaListEl([cityName(inf), ...inf.types.map(type => t(`type.${type}`))]),
          el('span', { class: 'applicant-top__cta', text: t('profile.view') }),
        ]),
      ]),
      el('div', { class: 'applicant-followers' }, followerPairs.map(pair => {
        const className = pair.primary ? 'applicant-followers__primary' : '';
        const text = t('app.followersOn', {
          n: followers(pair.count),
          platform: t(`platform.${pair.platform}`),
        });
        return profileLinkEl(ctx, {
          url: inf.links[pair.platform], sample: inf.sample?.includes(pair.platform), text, className,
        }) || el('span', { class: className, text });
      })),
      el('p', {
        class: noteText ? 'body-copy' : 'muted-copy',
        text: noteText || t('app.noNote'),
      }),
    ];

    rows.push(...decisionRows(ctx, ann, app));

    return el('article', { class: 'applicant-row' }, rows);
  };

  let applicantsBody;
  if (!apps.length) {
    applicantsBody = el('div', { class: 'empty-box' }, [
      el('h3', { class: 'empty-box__title', text: t('detail.noApps') }),
      el('p', { class: 'muted-copy', text: t('detail.noAppsText') }),
      !ctx.lockedRole && ann.open ? el('button', {
        type: 'button',
        class: 'btn btn--secondary',
        text: t('detail.applyAsInfluencer'),
        onClick: () => {
          if (!store.getInfluencer() || store.isUntouched('influencer')) store.useSampleInfluencer();
          ctx.navigate(`/influencer/a/${ann.id}`);
        },
      }) : null,
    ]);
  } else if (!filteredApps.length) {
    applicantsBody = el('div', { class: 'empty-box' }, [
      el('p', { class: 'muted-copy', text: t('detail.noneHere') }),
      el('button', {
        type: 'button',
        class: 'btn btn--secondary btn--compact',
        text: t('common.showAll'),
        onClick: () => {
          applicantFilterByAnn.set(ann.id, 'all');
          ctx.rerenderCurrent();
        },
      }),
    ]);
  } else {
    applicantsBody = el('div', { class: 'applicant-list' }, filteredApps.map(renderApplicantRow));
  }

  const expired = isExpired(ann.deadline);
  const manageActions = [];
  // The other button takes its place with the same id, so the focus stays. The line under the photo
  // comes or goes with it: the page scrolls along, and the button stays where it was pressed.
  const manageButton = (label, save, done) => el('button', {
    id: 'ann-manage',
    type: 'button',
    class: 'btn btn--secondary',
    text: t(label),
    onClick: (e) => {
      const { top } = e.currentTarget.getBoundingClientRect();
      ctx.holdTaps();
      if (!save(ann.id)) return;
      ctx.announce(t(done));
      const button = document.getElementById('ann-manage');
      if (button) button.closest('.app-scroll').scrollTop += button.getBoundingClientRect().top - top;
    },
  });
  if (ann.open) manageActions.push(manageButton('detail.closeAnn', store.closeAnnouncement, 'detail.closedToast'));
  else if (!expired) manageActions.push(manageButton('detail.reopenAnn', store.reopenAnnouncement, 'detail.reopenedToast'));

  const content = el('div', {}, [
    el('div', { class: 'top-nav top-nav--lined' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack('/brand/mine'),
      }, icon('back', 20)),
      el('div', { class: 'top-nav__text' }, [
        el('h1', { class: 'top-nav__title', tabindex: '-1', text: pick(ann.title) }),
        el('p', { class: 'top-nav__sub num', text: tn('mine.count', apps.length) }),
      ]),
    ]),
    el('div', { class: 'brand-detail-photo' }, photoEl(ann.photo, { eager: true })),
    !ann.open ? el('div', { class: 'fit-strip fit-strip--neutral', text: t('detail.closedInfo') }) : null,
    el('div', { class: 'brand-detail-facts' }, [
      rewardEl(ann),
      metaListEl([
        t('find.minShort', { x: followers(ann.min) }),
        t(`platform.${ann.platform}`),
        t('find.byShort', { x: day(ann.deadline) }),
        ...ann.types.map(type => t(`type.${type}`)),
      ]),
    ]),
    el('section', {}, [
      el('div', { class: 'applicants-head' }, [
        el('h2', { class: 'applicants-title', text: t('detail.applicants') }),
      ]),
      apps.length ? el('div', {
        class: 'chip-scroller',
        role: 'group',
        'aria-label': t('detail.applicants'),
        dataset: { scrollerKey: `brand-apps-${ann.id}` },
      },
        filterChips.map(chip => el('button', {
          id: `brand-app-chip-${chip.key}`,
          type: 'button',
          class: 'chip',
          'aria-pressed': String(currentFilter === chip.key),
          onClick: () => {
            applicantFilterByAnn.set(ann.id, chip.key);
            ctx.rerenderCurrent();
          },
        }, [
          el('span', { text: chip.label }),
          el('span', { class: 'chip-count', text: String(chip.count) }),
        ]))) : null,
      applicantsBody,
      apps.length ? el('p', { class: 'applicants-note', text: t('app.statement') }) : null,
    ]),
    el('div', { class: 'form-body brand-detail-manage' }, [
      el('section', {}, [
        el('h2', { class: 'section-label', text: t('post.desc') }),
        el('p', { class: 'muted-copy', text: pick(ann.desc) }),
      ]),
      ...manageActions,
    ]),
  ]);

  return {
    title: pick(ann.title),
    showDemoBar: true,
    tabs: 'brand',
    activeTab: 'announcements',
    content,
  };
}

export function renderBrandAccount(ctx) {
  const brand = store.getBrand();
  if (!brand) return null;

  const isOwn = brand.id === store.getOwnBrand()?.id;
  const announcements = store.myAnnouncements();

  const content = el('div', {}, [
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('profile.title') }),
    ]),
    el('div', { class: 'profile-head' }, [
      avatarEl(brand, { large: true, pink: true }),
      el('div', { class: 'applicant-info' }, [
        el('div', { class: 'ann-title', text: brand.name }),
        metaListEl([...brand.types.map(type => t(`type.${type}`)), cityName(brand)]),
      ]),
    ]),
    linksSectionEl(ctx, 'brand', brand),
    el('div', { class: 'profile-section' }, [
      el('button', {
        type: 'button',
        class: 'btn btn--primary',
        text: t('mine.post'),
        onClick: () => {
          ctx.clearJustPosted();
          ctx.navigate('/brand/new/1');
        },
      }),
      isOwn ? shareBtnEl(ctx, 'brand') : null,
    ]),
    announcements.length ? annSectionEl(ctx, 'brand', t('mine.title'), announcements) : null,
    postsSectionEl(ctx, 'brand', 'brand', brand.id, { own: isOwn }),
    el('section', { class: 'profile-section' }, [
      el('h2', { class: 'section-label', text: t('account.membership') }),
      el('div', { class: 'kv-list' }, [
        el('div', { class: 'kv-row' }, [
          el('span', { class: 'kv-row__k', text: t(`plan.${brand.plan || 'monthly'}`) }),
          el('span', { class: 'pill pill--pink', text: t('account.active') }),
        ]),
      ]),
      el('button', {
        type: 'button',
        class: 'btn btn--secondary',
        text: t('account.change'),
        onClick: () => ctx.navigate('/brand/account/plan'),
      }),
    ]),
    el('section', { class: 'profile-section' }, [
      el('h2', { class: 'section-label', text: t('account.details') }),
      el('dl', { class: 'kv-list' }, [
        el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('brandJoin.name') }),
          el('dd', { class: 'kv-row__v', text: brand.name }),
        ]),
        el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('brandJoin.sector') }),
          el('dd', { class: 'kv-row__v', text: brand.types.map(type => t(`type.${type}`)).join(', ') }),
        ]),
        el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('brandJoin.city') }),
          el('dd', { class: 'kv-row__v', text: cityName(brand) }),
        ]),
        isOwn ? el('div', { class: 'kv-row' }, [
          el('dt', { class: 'kv-row__k', text: t('brandJoin.email') }),
          el('dd', { class: 'kv-row__v', text: brand.email }),
        ]) : null,
      ]),
      isOwn ? el('button', {
        type: 'button',
        class: 'btn btn--secondary',
        text: t('account.edit'),
        onClick: () => {
          brandEditState = null;
          ctx.navigate('/brand/account/edit');
        },
      }) : null,
    ]),
  ]);

  return {
    title: t('profile.title'),
    showDemoBar: true,
    tabs: 'brand',
    activeTab: 'profile',
    content,
  };
}

export function renderBrandApplicant(ctx, annId, appId, { isFreshVisit = false } = {}) {
  const ann = store.announcement(annId);
  if (!ann || !ann.own) return null;
  const app = store.applicationsFor(ann.id).find(item => item.id === appId);
  if (!app) return null;
  if (isFreshVisit) changingDecisionAppId = null;

  const inf = app.influencer;
  const noteText = pick(app.note).trim();
  const others = otherLinksEl(ctx, inf.other);

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack(`/brand/a/${ann.id}`),
      }, icon('back', 20)),
    ]),
    el('div', { class: 'profile-hero' }, [
      avatarEl(inf, { xl: true, pink: true }),
      el('h1', { class: 'page-title', tabindex: '-1', text: inf.name }),
      metaListEl([cityName(inf), ...inf.types.map(type => t(`type.${type}`))]),
    ]),
    el('section', { class: 'profile-section' }, [
      el('h2', { class: 'section-label', text: t('profile.followers') }),
      el('dl', { class: 'kv-list' }, orderedFollowerPairs(inf.followers, ann.platform).map(pair => {
        const name = t(`platform.${pair.platform}`);
        const link = profileLinkEl(ctx, {
          url: inf.links[pair.platform], sample: inf.sample?.includes(pair.platform), text: name,
        });
        return el('div', { class: `kv-row ${link ? 'kv-row--link' : ''}`.trim() }, [
          el('dt', { class: 'kv-row__k' }, link || name),
          el('dd', { class: 'kv-row__v', text: number(pair.count) }),
        ]);
      })),
      el('p', { class: 'muted-copy', text: t('app.statement') }),
    ]),
    others ? el('section', { class: 'profile-section' }, [
      el('h2', { class: 'section-label', text: t('links.other') }),
      others,
    ]) : null,
    el('section', { class: 'profile-section' }, [
      el('h2', { class: 'section-label', text: t('profile.note') }),
      el('p', { class: 'muted-copy', text: pick(ann.title) }),
      el('p', { class: noteText ? 'body-copy' : 'muted-copy', text: noteText || t('app.noNote') }),
      ...decisionRows(ctx, ann, app),
    ]),
    postsSectionEl(ctx, 'brand', 'influencer', inf.id),
  ]);

  return { title: inf.name, showDemoBar: true, tabs: 'brand', activeTab: 'announcements', content };
}
