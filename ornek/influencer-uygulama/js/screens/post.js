import { rewardEl } from '../cards.js';
import { GIVES, PHOTOS, PLATFORMS, TYPES } from '../config.js';
import { day, followers, number, parseNumber, t } from '../i18n.js';
import * as store from '../store.js';
import * as validate from '../validate.js';
import { goTo, topicField } from '../fields.js';
import { icon } from '../icons.js';
import {
  addDaysIso, currencySymbol, el, metaListEl, photoEl, progressEl, setFieldError, SUGGESTED_PHOTO,
} from '../ui.js';

const MIN_PRESETS = [1000, 5000, 10000, 50000, 100000];
const DEADLINE_PRESETS = [
  { key: 'd1', days: 7 },
  { key: 'd2', days: 14 },
  { key: 'd4', days: 30 },
];

export function postDraftKey() {
  return `post:${store.getBrand()?.id}`;
}

export function isPostStep1Valid(draft) {
  return Boolean(
    draft
    && Array.isArray(draft.types) && draft.types.some(type => TYPES.includes(type))
    && PLATFORMS.includes(draft.platform)
    && validate.followers(draft.minText) === null,
  );
}

export function isPostStep2Valid(draft) {
  return Boolean(
    draft
    && validate.title(draft.title) === null
    && validate.desc(draft.desc) === null
    && PHOTOS.includes(draft.photo),
  );
}

function sizeClassForNumber(text) {
  const len = String(text || '').trim().length;
  if (len >= 11) return 'big-num-input big-num-input--sm';
  if (len >= 8) return 'big-num-input big-num-input--md';
  return 'big-num-input';
}

// The first chosen topic names the picture.
function suggestedPhoto(draft) {
  return SUGGESTED_PHOTO[draft.types[0]] || PHOTOS[0];
}

export function renderPostStep(ctx, step) {
  const draftKey = postDraftKey();
  const draft = store.getDraft(draftKey) || {};
  draft.types = TYPES.filter(type => Array.isArray(draft.types) && draft.types.includes(type));
  const save = () => ctx.writeDraft(draftKey, draft);

  if (step === 1) {
    const topics = topicField('p1-type', t('post.type'), draft, () => {
      if (!draft.photoManual) draft.photo = suggestedPhoto(draft);
      save();
    });

    const platErr = el('p', { id: 'p1-plat-err', class: 'field__err', role: 'alert' });
    const platBtns = [];
    const platWrap = el('div', {
      class: 'chip-wrap',
      role: 'group',
      'aria-labelledby': 'p1-plat-label',
      'aria-describedby': 'p1-plat-err',
    });
    for (const key of PLATFORMS) {
      const btn = el('button', {
        type: 'button',
        class: 'chip',
        'aria-pressed': String(draft.platform === key),
        text: t(`platform.${key}`),
        onClick: () => {
          draft.platform = key;
          save();
          for (const item of platBtns) item.el.setAttribute('aria-pressed', String(item.key === key));
          platErr.textContent = '';
        },
      });
      platBtns.push({ el: btn, key });
      platWrap.appendChild(btn);
    }

    const minErr = el('p', { id: 'p1-min-err', class: 'field__err', role: 'alert' });
    let currentMinText;
    if (!Object.hasOwn(draft, 'minText')) {
      currentMinText = number(10000);
      draft.minText = currentMinText;
      save();
    } else {
      currentMinText = String(draft.minText ?? '');
      const parsedMin = parseNumber(currentMinText);
      if (parsedMin !== null && currentMinText.trim() !== '') {
        const formatted = number(parsedMin);
        if (formatted !== currentMinText) {
          currentMinText = formatted;
          draft.minText = formatted;
          save();
        }
      }
    }
    const minInput = el('input', {
      id: 'p1-min',
      name: 'minFollowers',
      type: 'text',
      inputmode: 'numeric',
      autocomplete: 'off',
      enterkeyhint: 'next',
      class: sizeClassForNumber(currentMinText),
      placeholder: '0',
      value: currentMinText,
    });

    const presetBtns = [];
    const syncPresets = () => {
      const parsed = parseNumber(minInput.value);
      for (const item of presetBtns) {
        item.el.setAttribute('aria-pressed', String(parsed === item.value));
      }
    };

    minInput.addEventListener('input', () => {
      draft.minText = minInput.value;
      minInput.className = sizeClassForNumber(minInput.value);
      save();
      syncPresets();
      if (minErr.textContent && !validate.followers(draft.minText)) {
        setFieldError(minInput, minErr, null);
      }
    });

    const presetWrap = el('div', { class: 'chip-wrap', role: 'group', 'aria-label': t('post.min') });
    for (const val of MIN_PRESETS) {
      const btn = el('button', {
        type: 'button',
        class: 'chip',
        text: followers(val),
        onClick: () => {
          draft.minText = number(val);
          minInput.value = draft.minText;
          minInput.className = sizeClassForNumber(draft.minText);
          save();
          syncPresets();
          setFieldError(minInput, minErr, null);
        },
      });
      presetBtns.push({ el: btn, value: val });
      presetWrap.appendChild(btn);
    }
    syncPresets();

    const formId = 'post-step-1';
    const handleNext = (e) => {
      e.preventDefault();
      const badTopic = topics.check();
      const ePlat = PLATFORMS.includes(draft.platform) ? null : 'err.choose';
      const eMin = validate.followers(draft.minText);

      platErr.textContent = ePlat ? t(ePlat) : '';
      setFieldError(minInput, minErr, eMin);

      if (badTopic) { goTo(badTopic); return; }
      if (ePlat) { platBtns[0].el.focus(); return; }
      if (eMin) { minInput.focus(); return; }

      if (!draft.photo) {
        draft.photo = suggestedPhoto(draft);
        save();
      }
      ctx.navigate('/brand/new/2');
    };

    const content = el('div', {}, [
      el('div', { class: 'top-nav' }, [
        el('button', {
          type: 'button',
          class: 'icon-btn',
          'aria-label': t('common.back'),
          onClick: () => ctx.goBack('/brand/mine'),
        }, icon('back', 20)),
      ]),
      progressEl(1, 3),
      el('div', { class: 'page-head' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('post.s1Title') }),
      ]),
      el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleNext }, [
        topics.node,
        el('div', { class: 'field' }, [
          el('span', { id: 'p1-plat-label', class: 'field__label', text: t('post.platform') }),
          platWrap,
          platErr,
        ]),
        el('div', { class: 'field' }, [
          el('label', { class: 'field__label', for: 'p1-min', text: t('post.min') }),
          minInput,
          minErr,
          presetWrap,
        ]),
      ]),
    ]);

    const dock = el('div', { class: 'dock' },
      el('div', { class: 'dock__inner' }, [
        el('button', { type: 'submit', form: formId, class: 'btn btn--primary', text: t('common.continue') }),
      ]));

    return { title: t('post.s1Title'), isForm: true, showDemoBar: true, tabs: null, content, dock };
  }

  if (step === 2) {
    if (!PHOTOS.includes(draft.photo)) {
      draft.photo = suggestedPhoto(draft);
      save();
    }

    const titleErr = el('p', { id: 'p2-title-err', class: 'field__err', role: 'alert' });
    const titleCounter = el('span', { class: 'field__counter' });
    const titleInput = el('input', {
      id: 'p2-title',
      name: 'title',
      type: 'text',
      class: 'input',
      autocomplete: 'off',
      enterkeyhint: 'next',
      placeholder: t('post.titlePh'),
      value: draft.title || '',
    });

    const syncTitleCount = () => {
      const len = [...titleInput.value.trim()].length;
      titleCounter.textContent = `${len} / 70`;
      titleCounter.classList.toggle('field__counter--over', len > 70);
    };
    syncTitleCount();

    titleInput.addEventListener('input', () => {
      draft.title = titleInput.value;
      save();
      syncTitleCount();
      if (titleErr.textContent && !validate.title(draft.title)) setFieldError(titleInput, titleErr, null);
    });

    const descErr = el('p', { id: 'p2-desc-err', class: 'field__err', role: 'alert' });
    const descCounter = el('span', { class: 'field__counter' });
    const descInput = el('textarea', {
      id: 'p2-desc',
      name: 'desc',
      class: 'textarea',
      rows: '4',
      autocomplete: 'off',
      placeholder: t('post.descPh'),
      value: draft.desc || '',
    });

    const syncDescCount = () => {
      const len = [...descInput.value.trim()].length;
      descCounter.textContent = `${len} / 400`;
      descCounter.classList.toggle('field__counter--over', len > 400);
    };
    syncDescCount();

    descInput.addEventListener('input', () => {
      draft.desc = descInput.value;
      save();
      syncDescCount();
      if (descErr.textContent && !validate.desc(draft.desc)) setFieldError(descInput, descErr, null);
    });

    const photoBtns = [];
    const photoGrid = el('div', { class: 'photo-grid', role: 'group', 'aria-labelledby': 'p2-photo-label' });
    PHOTOS.forEach((name, idx) => {
      const btn = el('button', {
        type: 'button',
        class: 'photo-pick',
        'aria-pressed': String(draft.photo === name),
        'aria-label': `${t('post.photo')} ${idx + 1}`,
        onClick: () => {
          draft.photo = name;
          draft.photoManual = true;
          save();
          for (const item of photoBtns) item.el.setAttribute('aria-pressed', String(item.name === name));
        },
      }, [
        photoEl(name, { eager: idx < 6 }),
        el('span', { class: 'photo-pick__check', 'aria-hidden': 'true' }, icon('check', 14)),
      ]);
      photoBtns.push({ el: btn, name });
      photoGrid.appendChild(btn);
    });

    const formId = 'post-step-2';
    const handleNext = (e) => {
      e.preventDefault();
      const eTitle = validate.title(draft.title);
      const eDesc = validate.desc(draft.desc);
      setFieldError(titleInput, titleErr, eTitle, { max: 70 });
      setFieldError(descInput, descErr, eDesc, { max: 400 });
      if (eTitle) { titleInput.focus(); return; }
      if (eDesc) { descInput.focus(); return; }
      ctx.navigate('/brand/new/3');
    };

    const content = el('div', {}, [
      el('div', { class: 'top-nav' }, [
        el('button', {
          type: 'button',
          class: 'icon-btn',
          'aria-label': t('common.back'),
          onClick: () => ctx.goBack('/brand/new/1'),
        }, icon('back', 20)),
      ]),
      progressEl(2, 3),
      el('div', { class: 'page-head' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('post.s2Title') }),
      ]),
      el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleNext }, [
        el('div', { class: 'field' }, [
          el('div', { class: 'field__head' }, [
            el('label', { class: 'field__label', for: 'p2-title', text: t('post.title') }),
            titleCounter,
          ]),
          titleInput,
          titleErr,
        ]),
        el('div', { class: 'field' }, [
          el('div', { class: 'field__head' }, [
            el('label', { class: 'field__label', for: 'p2-desc', text: t('post.desc') }),
            descCounter,
          ]),
          descInput,
          descErr,
        ]),
        el('div', { class: 'field' }, [
          el('span', { id: 'p2-photo-label', class: 'field__label', text: t('post.photo') }),
          photoGrid,
        ]),
      ]),
    ]);

    const dock = el('div', { class: 'dock' },
      el('div', { class: 'dock__inner' }, [
        el('button', { type: 'submit', form: formId, class: 'btn btn--primary', text: t('common.continue') }),
      ]));

    return { title: t('post.s2Title'), isForm: true, showDemoBar: true, tabs: null, content, dock };
  }

  // Step 3: what the brand gives, deadline, live card preview
  draft.gives = Array.isArray(draft.gives) ? GIVES.filter(give => draft.gives.includes(give)) : ['money'];
  if (!draft.deadline && !draft.deadlinePreset) {
    draft.deadlinePreset = 'd2';
  }
  const activeDeadlinePreset = DEADLINE_PRESETS.find(p => p.key === draft.deadlinePreset);
  if (activeDeadlinePreset) {
    const freshDeadline = addDaysIso(activeDeadlinePreset.days);
    if (draft.deadline !== freshDeadline) {
      draft.deadline = freshDeadline;
      save();
    }
  } else if (!draft.deadline) {
    draft.deadlinePreset = 'd2';
    draft.deadline = addDaysIso(14);
    save();
  }

  const brand = store.getBrand();
  const budgetErr = el('p', { id: 'p3-budget-err', class: 'field__err', role: 'alert' });
  const budgetInput = el('input', {
    id: 'p3-budget',
    name: 'budget',
    type: 'text',
    inputmode: 'numeric',
    autocomplete: 'off',
    enterkeyhint: 'done',
    class: 'input-prefix__field',
    placeholder: '800',
    value: draft.budgetText || '',
  });

  const budgetField = el('div', { class: 'field' }, [
    el('label', { class: 'field__label', for: 'p3-budget', text: t('post.budget') }),
    el('div', { class: 'input-prefix' }, [
      el('span', { class: 'input-prefix__sym', 'aria-hidden': 'true', text: currencySymbol() }),
      budgetInput,
    ]),
    budgetErr,
  ]);

  const perkErr = el('p', { id: 'p3-perk-err', class: 'field__err', role: 'alert' });
  const perkInput = el('input', {
    id: 'p3-perk',
    name: 'perk',
    type: 'text',
    autocomplete: 'off',
    enterkeyhint: 'done',
    class: 'input',
    value: draft.perk || '',
    onInput: () => {
      draft.perk = perkInput.value;
      save();
      updatePreview();
      if (perkErr.textContent && !validate.perk(draft.perk)) setFieldError(perkInput, perkErr, null);
    },
  });
  const perkField = el('div', { class: 'field' }, [
    el('label', { class: 'field__label', for: 'p3-perk', text: t('give.perk') }),
    perkInput,
    perkErr,
  ]);

  const givesErr = el('p', { id: 'p3-gives-err', class: 'field__err', role: 'alert' });
  // The first thing next to the money names the example.
  const syncGives = () => {
    const thing = draft.gives.find(give => give !== 'money');
    budgetField.hidden = !draft.gives.includes('money');
    perkField.hidden = !thing;
    if (thing) perkInput.placeholder = t(`give.ph.${thing}`);
  };
  const giveBtns = GIVES.map(give => el('button', {
    type: 'button',
    class: 'chip',
    'aria-pressed': String(draft.gives.includes(give)),
    text: t(`give.${give}`),
    onClick: (e) => {
      const picked = !draft.gives.includes(give);
      draft.gives = GIVES.filter(item => (item === give ? picked : draft.gives.includes(item)));
      e.currentTarget.setAttribute('aria-pressed', String(picked));
      save();
      if (draft.gives.length) givesErr.textContent = '';
      // A message about a box that is gone would come back with it.
      if (give === 'money') setFieldError(budgetInput, budgetErr, null);
      else if (!picked) setFieldError(perkInput, perkErr, null);
      syncGives();
      updatePreview();
    },
  }));
  syncGives();
  const givesField = el('div', { class: 'field' }, [
    el('span', { id: 'p3-gives-label', class: 'field__label', text: t('give.title') }),
    el('p', { id: 'p3-gives-hint', class: 'field__hint', text: t('infJoin.typeHint') }),
    el('div', {
      class: 'chip-wrap',
      role: 'group',
      'aria-labelledby': 'p3-gives-label',
      'aria-describedby': 'p3-gives-hint p3-gives-err',
    }, giveBtns),
    givesErr,
  ]);

  const dateErr = el('p', { id: 'p3-date-err', class: 'field__err', role: 'alert' });
  const dateInput = el('input', {
    id: 'p3-date',
    name: 'deadline',
    type: 'date',
    class: 'input',
    'aria-labelledby': 'p3-date-label',
    min: addDaysIso(1),
    max: addDaysIso(365),
    value: draft.deadline || '',
  });
  const dateWrap = el('div', { class: 'field' }, [dateInput]);
  dateWrap.hidden = draft.deadlinePreset !== 'pick';

  const previewMetaSlot = el('div');
  const updatePreview = () => {
    const parsedMin = parseNumber(draft.minText || '') ?? 0;
    const deadlineDate = validate.deadline(draft.deadline) === null
      ? new Date(`${draft.deadline}T00:00:00`)
      : null;

    const items = [t('find.minShort', { x: followers(parsedMin) })];
    if (draft.platform) items.push(t(`platform.${draft.platform}`));
    if (deadlineDate) items.push(t('find.byShort', { x: day(deadlineDate) }));
    items.push(...draft.types.map(type => t(`type.${type}`)));
    previewMetaSlot.replaceChildren(rewardEl({
      gives: draft.gives,
      budget: parseNumber(draft.budgetText || ''),
      perk: draft.gives.some(give => give !== 'money') ? (draft.perk || '').trim() : '',
    }), metaListEl(items));
  };

  budgetInput.addEventListener('input', () => {
    draft.budgetText = budgetInput.value;
    save();
    updatePreview();
    if (budgetErr.textContent && !validate.budget(draft.budgetText)) {
      setFieldError(budgetInput, budgetErr, null);
    }
  });

  const dateBtns = [];
  const syncDateChips = () => {
    for (const item of dateBtns) {
      item.el.setAttribute('aria-pressed', String(draft.deadlinePreset === item.key));
    }
    dateWrap.hidden = draft.deadlinePreset !== 'pick';
  };

  const dateChipWrap = el('div', { class: 'chip-wrap', role: 'group', 'aria-labelledby': 'p3-date-label' });
  for (const preset of DEADLINE_PRESETS) {
    const btn = el('button', {
      type: 'button',
      class: 'chip',
      text: t(`post.${preset.key}`),
      onClick: () => {
        draft.deadlinePreset = preset.key;
        draft.deadline = addDaysIso(preset.days);
        dateInput.value = draft.deadline;
        save();
        syncDateChips();
        setFieldError(dateInput, dateErr, null);
        updatePreview();
      },
    });
    dateBtns.push({ el: btn, key: preset.key });
    dateChipWrap.appendChild(btn);
  }
  const pickBtn = el('button', {
    type: 'button',
    class: 'chip',
    text: t('post.dPick'),
    onClick: () => {
      draft.deadlinePreset = 'pick';
      save();
      syncDateChips();
      dateInput.focus();
    },
  });
  dateBtns.push({ el: pickBtn, key: 'pick' });
  dateChipWrap.appendChild(pickBtn);
  syncDateChips();

  dateInput.addEventListener('change', () => {
    draft.deadline = dateInput.value;
    draft.deadlinePreset = 'pick';
    save();
    syncDateChips();
    updatePreview();
    if (dateErr.textContent && !validate.deadline(draft.deadline)) {
      setFieldError(dateInput, dateErr, null);
    }
  });

  updatePreview();

  const previewCard = el('div', { class: 'preview-box' }, [
    el('div', { class: 'ann-photo' }, photoEl(draft.photo || PHOTOS[0], { eager: true })),
    el('div', { class: 'ann-body' }, [
      el('div', { class: 'ann-brand', text: brand?.name || '' }),
      el('div', { class: 'ann-title', text: (draft.title || '').trim() }),
      previewMetaSlot,
    ]),
  ]);

  let submitting = false;
  const formId = 'post-step-3';
  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    const paysMoney = draft.gives.includes('money');
    const givesMore = draft.gives.some(give => give !== 'money');
    const eBudget = paysMoney ? validate.budget(draft.budgetText) : null;
    const ePerk = givesMore ? validate.perk(draft.perk) : null;
    const eDate = validate.deadline(draft.deadline);
    givesErr.textContent = draft.gives.length ? '' : t('err.chooseTopic');
    setFieldError(budgetInput, budgetErr, eBudget);
    setFieldError(perkInput, perkErr, ePerk, { max: 100 });
    setFieldError(dateInput, dateErr, eDate);
    if (!draft.gives.length) { goTo({ control: giveBtns[0], errEl: givesErr }); return; }
    if (eBudget) { goTo({ control: budgetInput, errEl: budgetErr }); return; }
    if (ePerk) { goTo({ control: perkInput, errEl: perkErr }); return; }
    if (eDate) {
      draft.deadlinePreset = 'pick';
      syncDateChips();
      dateInput.focus();
      return;
    }

    submitting = true;
    const id = store.addAnnouncement({
      types: draft.types,
      platform: draft.platform,
      min: parseNumber(draft.minText),
      title: draft.title.trim(),
      desc: draft.desc.trim(),
      photo: draft.photo,
      gives: draft.gives,
      budget: paysMoney ? parseNumber(draft.budgetText) : undefined,
      perk: givesMore ? draft.perk.trim() : undefined,
      deadline: draft.deadline,
    });
    if (id) {
      ctx.clearDraftSilent(draftKey);
      ctx.markJustPosted();
      ctx.navigate(`/brand/posted/${id}`, null, { replace: true });
    } else {
      submitting = false;
    }
  };

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [
      el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('common.back'),
        onClick: () => ctx.goBack('/brand/new/2'),
      }, icon('back', 20)),
    ]),
    progressEl(3, 3),
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('post.s3Title') }),
    ]),
    el('form', { id: formId, class: 'form-body', novalidate: true, onSubmit: handleSubmit }, [
      givesField,
      budgetField,
      perkField,
      el('div', { class: 'field' }, [
        el('span', { id: 'p3-date-label', class: 'field__label', text: t('post.deadline') }),
        dateChipWrap,
        dateWrap,
        dateErr,
      ]),
      el('div', { class: 'field' }, [
        el('span', { class: 'field__label', text: t('post.preview') }),
        previewCard,
      ]),
    ]),
  ]);

  const dock = el('div', { class: 'dock' },
    el('div', { class: 'dock__inner' }, [
      el('button', { type: 'submit', form: formId, class: 'btn btn--primary', text: t('post.publish') }),
    ]));

  return { title: t('post.s3Title'), isForm: true, showDemoBar: true, tabs: null, content, dock };
}
