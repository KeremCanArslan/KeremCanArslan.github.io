// Form parts shared by influencer and brand: topics, own picture and links.
import { PLATFORMS, TYPES } from './config.js';
import { t } from './i18n.js';
import * as store from './store.js';
import { icon } from './icons.js';
import { MAX_OTHER_LINKS, otherProfileLink, profileLink } from './links.js';
import { avatarEl, el, setFieldError } from './ui.js';

const MAX_FILE = 25 * 1024 * 1024;
const PHOTO_SIDE = 512;

const LINK_ATTRS = {
  type: 'text',
  inputmode: 'url',
  class: 'input',
  autocomplete: 'off',
  autocapitalize: 'none',
  autocorrect: 'off',
  spellcheck: 'false',
  enterkeyhint: 'next',
};

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

// A square from the middle, at most 512 px, as a JPEG small enough for the record: { photo } or { error }.
async function shrinkPhoto(file) {
  if (file.size > MAX_FILE) return { error: 'err.photoBig' };
  if (file.type && !file.type.startsWith('image/')) return { error: 'err.photoType' };
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement('canvas');
    for (let size = Math.min(PHOTO_SIDE, side); size > 0; size = Math.floor(size * 0.8)) {
      canvas.width = size;
      canvas.height = size;
      const paint = canvas.getContext('2d');
      paint.fillStyle = '#FFFFFF'; // behind see-through logos
      paint.fillRect(0, 0, size, size);
      paint.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side,
        0, 0, size, size);
      const photo = canvas.toDataURL('image/jpeg', 0.82);
      if (photo.length <= store.MAX_PHOTO_CHARS) return { photo };
    }
    return { error: 'err.photoOpen' };
  } catch {
    return { error: 'err.photoOpen' };
  } finally {
    URL.revokeObjectURL(url);
  }
}

// draft keeps photo (own picture) or avatar (sample picture); both empty shows the initials.
export function photoField(prefix, labelText, draft, save) {
  // Only the last pick or removal counts: each one takes the next number.
  let turn = 0;
  let pending = false;
  const optionalEl = el('span', { text: t('common.optional') });
  const busyEl = el('span', { id: `${prefix}-photo-busy`, role: 'status' });
  const setPending = (value) => {
    pending = value;
    optionalEl.hidden = value;
    busyEl.textContent = value ? t('photo.busy') : '';
  };
  const errEl = el('p', { id: `${prefix}-photo-err`, class: 'field__err', role: 'alert' });
  const preview = el('div', { class: 'photo-row__preview' });
  const input = el('input', { id: `${prefix}-photo`, type: 'file', accept: 'image/*', hidden: true });
  const choose = el('button', {
    type: 'button',
    class: 'btn btn--secondary btn--compact',
    'aria-describedby': errEl.id,
    onClick: () => {
      // Also a text box that kept the focus: the phone keyboard closes before the picker opens.
      document.activeElement?.blur();
      input.click();
    },
  });
  const remove = el('button', {
    type: 'button',
    class: 'btn-link',
    text: t('photo.remove'),
    onClick: () => {
      turn += 1;
      setPending(false);
      draft.photo = '';
      draft.avatar = '';
      errEl.textContent = '';
      save();
      show();
      choose.focus();
    },
  });
  const show = () => {
    const has = Boolean(draft.photo || draft.avatar);
    preview.replaceChildren(has || draft.name
      ? avatarEl(draft, { large: true, pink: true })
      : el('span', { class: 'avatar avatar--lg avatar--pink', 'aria-hidden': 'true' }, icon('user', 24)));
    choose.textContent = t(has ? 'photo.change' : 'photo.add');
    remove.hidden = !has;
  };
  show();

  const node = el('div', { class: 'field' }, [
    el('div', { class: 'field__head' }, [
      el('span', { class: 'field__label', text: labelText }),
      el('span', { class: 'field__hint' }, [optionalEl, busyEl]),
    ]),
    el('div', { class: 'photo-row' }, [preview, choose, remove]),
    input,
    errEl,
  ]);

  input.addEventListener('change', async () => {
    const file = input.files[0];
    input.value = ''; // the same file can be picked again
    if (!file) return;
    turn += 1;
    const mine = turn;
    errEl.textContent = '';
    setPending(true);
    const result = await shrinkPhoto(file);
    if (mine !== turn) return; // another picture was picked, or the photo was removed
    setPending(false);
    if (!node.isConnected) return; // the screen was left meanwhile
    if (result.photo && !store.hasRoomFor(result.photo)) result.error = 'err.photoRoom';
    errEl.textContent = result.error ? t(result.error) : '';
    if (result.error) {
      errEl.scrollIntoView({ block: 'nearest' });
      return;
    }
    draft.photo = result.photo;
    draft.avatar = '';
    save();
    show();
  });

  // Asked on submit: while a picture is being prepared the form waits, and shows why.
  const busy = () => {
    if (pending) node.scrollIntoView({ block: 'nearest' });
    return pending;
  };

  return { node, busy };
}

// Several topics can be on at once; they are kept in the order of the list.
export function topicField(id, labelText, draft, save) {
  const errEl = el('p', { id: `${id}-err`, class: 'field__err', role: 'alert' });
  const buttons = TYPES.map(key => el('button', {
    type: 'button',
    class: 'chip',
    'aria-pressed': String(draft.types.includes(key)),
    text: t(`type.${key}`),
    onClick: (e) => {
      const picked = !draft.types.includes(key);
      draft.types = TYPES.filter(type => (type === key ? picked : draft.types.includes(type)));
      e.currentTarget.setAttribute('aria-pressed', String(picked));
      save();
      if (draft.types.length) errEl.textContent = '';
    },
  }));
  const node = el('div', { class: 'field' }, [
    el('span', { id: `${id}-label`, class: 'field__label', text: labelText }),
    el('p', { id: `${id}-hint`, class: 'field__hint', text: t('infJoin.typeHint') }),
    el('div', {
      class: 'chip-wrap',
      role: 'group',
      'aria-labelledby': `${id}-label`,
      'aria-describedby': `${id}-hint ${id}-err`,
    }, buttons),
    errEl,
  ]);
  // Returns where to go when nothing is picked.
  const check = () => {
    const ok = draft.types.length > 0;
    errEl.textContent = ok ? '' : t('err.chooseTopic');
    return ok ? null : { control: buttons[0], errEl };
  };
  return { node, check };
}

// Brand profiles: the three platforms without follower numbers, all optional.
export function socialLinksField(prefix, draft, save, sample = []) {
  const controls = PLATFORMS.map(platform => {
    const id = `${prefix}-l-${platform}`;
    const errEl = el('p', { id: `${id}-err`, class: 'field__err', role: 'alert' });
    const input = el('input', {
      ...LINK_ATTRS,
      id,
      name: `link_${platform}`,
      placeholder: sample.includes(platform) ? t('link.samplePh') : t('infJoin.linkPh'),
      value: String(draft.links[platform] ?? ''),
      onInput: (e) => {
        draft.links[platform] = e.target.value;
        save();
        if (errEl.textContent && (!e.target.value.trim() || profileLink(platform, e.target.value).url)) {
          setFieldError(input, errEl, null);
        }
      },
    });
    const node = el('div', { class: 'field' }, [
      el('label', { class: 'field__label', for: id, text: t(`platform.${platform}`) }),
      input,
      errEl,
    ]);
    return { platform, input, errEl, node };
  });

  const nodes = [
    el('div', { class: 'platform-block' }, [
      el('div', { class: 'field__head' }, [
        el('span', { class: 'platform-block__name', text: t('links.social') }),
        el('span', { class: 'field__hint', text: t('common.optional') }),
      ]),
      ...controls.map(control => control.node),
    ]),
  ];

  // Shows every message; returns what to save, or where to go.
  const check = () => {
    const links = {};
    let bad = null;
    for (const { platform, input, errEl } of controls) {
      const value = String(draft.links[platform] ?? '').trim();
      const result = value ? profileLink(platform, value) : {};
      setFieldError(input, errEl, result.error, { platform: t(`platform.${platform}`) });
      if (result.url) links[platform] = result.url;
      if (result.error && !bad) bad = { control: input, errEl };
    }
    return { links, bad };
  };

  return { nodes, check };
}

// Up to five more addresses, one row each. Empty rows are dropped on saving.
export function otherLinksField(prefix, draft, save) {
  let rows = [];
  const list = el('div', { class: 'link-rows' });
  const add = el('button', {
    id: `${prefix}-o-add`,
    type: 'button',
    class: 'btn btn--secondary',
    text: t('links.add'),
    onClick: () => {
      if (draft.other.length >= MAX_OTHER_LINKS) return;
      draft.other = [...draft.other, ''];
      save();
      render();
      rows.at(-1).input.focus();
    },
  });

  const render = () => {
    rows = draft.other.map((value, index) => {
      const id = `${prefix}-o-${index}`;
      const errEl = el('p', { id: `${id}-err`, class: 'field__err', role: 'alert' });
      const input = el('input', {
        ...LINK_ATTRS,
        id,
        name: `other_${index}`,
        placeholder: 'https://',
        'aria-label': t('links.item', { n: index + 1 }),
        value,
        onInput: (e) => {
          draft.other[index] = e.target.value;
          save();
          if (errEl.textContent && (!e.target.value.trim() || otherProfileLink(e.target.value).url)) {
            setFieldError(input, errEl, null);
          }
        },
      });
      const drop = el('button', {
        type: 'button',
        class: 'icon-btn',
        'aria-label': t('links.remove', { n: index + 1 }),
        onClick: () => {
          draft.other = draft.other.filter((_, i) => i !== index);
          save();
          render();
          add.focus();
        },
      }, icon('close', 20));
      const node = el('div', { class: 'field' }, [el('div', { class: 'link-row' }, [input, drop]), errEl]);
      return { input, errEl, node };
    });
    list.replaceChildren(...rows.map(row => row.node));
    add.hidden = draft.other.length >= MAX_OTHER_LINKS;
  };
  render();

  const node = el('div', { class: 'platform-block' }, [
    el('div', { class: 'field__head' }, [
      el('span', { class: 'platform-block__name', text: t('links.other') }),
      el('span', { class: 'field__hint', text: t('common.optional') }),
    ]),
    el('p', { class: 'field__hint', text: t('links.max', { n: MAX_OTHER_LINKS }) }),
    list,
    add,
  ]);

  const check = () => {
    const other = [];
    let bad = null;
    for (const { input, errEl } of rows) {
      const result = input.value.trim() ? otherProfileLink(input.value) : {};
      setFieldError(input, errEl, result.error);
      if (result.url) other.push(result.url);
      if (result.error && !bad) bad = { control: input, errEl };
    }
    return { other, bad };
  };

  return { node, check };
}

// The message stays in sight when the keyboard or the dock covers the lower part.
export function goTo({ control, errEl }) {
  control.focus();
  control.scrollIntoView({ block: 'nearest' }); // WebKit leaves a half hidden box where it is
  errEl.scrollIntoView({ block: 'nearest' });
}
