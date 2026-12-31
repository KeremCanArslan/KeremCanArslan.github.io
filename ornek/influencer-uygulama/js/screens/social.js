import {
  agoEl, annCardEl, annSectionEl, linksSectionEl, personLinkEl, postCardEl, postsSectionEl,
} from '../cards.js';
import { IMAGE_TYPES, MAX_FILE_BYTES, VIDEO_TYPES } from '../chat-files.js';
import { APP_NAME, MESSAGES, OWN_PAGE } from '../config.js';
import { goTo, loadImage } from '../fields.js';
import { cityName, pick, t, tn } from '../i18n.js';
import { icon } from '../icons.js';
import { profileName } from '../links.js';
import * as store from '../store.js';
import { avatarEl, el, metaListEl, setFieldError } from '../ui.js';
import * as validate from '../validate.js';
import { routeLink } from './chat.js';

const PHOTO_SIDE = 1600;
const MAX_TEXT = 200;

let search = { text: '', kind: null };
let share = null;

export function clearSocialUiState() {
  search = { text: '', kind: null };
  dropShare();
}

// Safari can still be reading a video that has just left the screen.
function releaseUrl(url) {
  if (url) setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function dropShare() {
  releaseUrl(share?.url);
  share = null;
}

function backBtnEl(ctx, fallback) {
  return el('button', {
    type: 'button', class: 'icon-btn', 'aria-label': t('common.back'), onClick: () => ctx.goBack(fallback),
  }, icon('back', 20));
}

// Everyone sees everyone: posts of both sides and the open announcements, newest first.
export function renderHome(ctx, role) {
  const cards = [
    ...store.posts().map(post => ({ at: post.createdAt, card: eager => postCardEl(ctx, role, post, { eager }) })),
    ...store.announcements().map(ann => ({ at: ann.at, card: eager => annCardEl(ctx, role, ann, { eager, tagged: true }) })),
  ].sort((a, b) => b.at - a.at);
  const unread = role === 'influencer' ? store.unreadNotices() : 0;

  return {
    title: t('tab.home'), isFeed: true, showDemoBar: true, tabs: role, activeTab: 'home',
    content: el('div', {}, [
      el('div', { class: 'page-head page-head--home' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: APP_NAME, translate: 'no' }),
        el('div', { class: 'page-head__actions' }, [
          el('button', {
            id: 'home-search',
            type: 'button',
            class: 'icon-btn',
            'aria-label': t('search.title'),
            onClick: () => {
              search = { text: '', kind: null };
              ctx.navigate(`/${role}/search`);
            },
          }, icon('search', 22)),
          role === 'influencer' ? el('button', {
            id: 'home-bell',
            type: 'button',
            class: 'icon-btn',
            'aria-label': unread ? `${t('notice.title')}, ${tn('notice.unread', unread)}` : t('notice.title'),
            onClick: () => ctx.navigate('/influencer/notifications'),
          }, [
            icon('bell', 22),
            unread ? el('span', { class: 'tab__badge icon-btn__badge', text: unread > 99 ? '99+' : String(unread) }) : null,
          ]) : null,
        ]),
      ]),
      el('div', { class: 'ann-list' }, cards.map(({ card }, i) => card(i < 2))),
    ]),
  };
}

export function renderNotices(ctx) {
  const list = store.notices();
  return {
    title: t('notice.title'), showDemoBar: true, tabs: 'influencer', activeTab: 'home',
    content: el('div', {}, [
      el('div', { class: 'top-nav' }, [backBtnEl(ctx, '/influencer/home')]),
      el('div', { class: 'page-head' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('notice.title') }),
        list.some(row => !row.read) ? el('button', {
          type: 'button', class: 'btn-link', text: t('notice.allRead'), onClick: () => {
            ctx.holdTaps();
            store.markAllNoticesRead();
          },
        }) : null,
      ]),
      list.length ? el('ul', { class: 'chat-rows' }, list.map(({ announcement: ann, read }) => el('li', {}, routeLink(
        ctx, `/influencer/a/${encodeURIComponent(ann.id)}`,
        { class: `chat-row notice-row${read ? '' : ' notice-row--new'}` }, [
          avatarEl(ann.brand, { pink: true }),
          el('div', { class: 'chat-row__copy' }, [
            el('p', { class: 'notice-row__text', text: t('notice.text', { brand: ann.brand.name }) }),
            el('h2', { class: 'notice-row__title', text: pick(ann.title) }),
            agoEl(ann.at),
          ]),
          read ? null : el('span', { class: 'pill pill--pink', text: t('common.new') }),
        ],
      )))) : el('div', { class: 'empty-box' }, [
        el('h2', { class: 'empty-box__title', text: t('notice.emptyTitle') }),
        el('p', { class: 'muted-copy', text: t('notice.emptyText') }),
      ]),
    ]),
  };
}

// Lina, LINA and lina, İzmir, IZMIR and izmir: all the same.
function plain(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
}

function matches({ person }, words) {
  // Topics and cities are found in every language of the app.
  const topics = person.types.flatMap(type => Object.values(MESSAGES).map(strings => strings[`type.${type}`]));
  const cities = store.cityNames(person);
  const usernames = plain(Object.values(person.links).map(profileName).join(' '));
  const text = plain([person.name, ...(typeof cities === 'string' ? [cities] : Object.values(cities)), ...topics, usernames].join(' '));
  return words.every(word => (word.startsWith('@') ? usernames.includes(word.slice(1)) : text.includes(word)));
}

export function renderSearch(ctx, role) {
  const input = el('input', {
    id: 'people-search', name: 'search', type: 'search', class: 'input', autocomplete: 'off', autocapitalize: 'none',
    spellcheck: 'false', enterkeyhint: 'search', maxlength: '60', 'aria-label': t('search.label'),
    placeholder: t('search.label'), value: search.text,
  });
  const results = el('div');
  const kinds = [[null, t('find.allTypes')], ['influencer', t('search.influencers')], ['brand', t('search.brands')]];
  const chips = kinds.map(([kind, text]) => el('button', {
    type: 'button', class: 'chip', text,
    onClick: () => {
      search.kind = kind;
      show();
    },
  }));

  const show = () => {
    chips.forEach((chip, i) => chip.setAttribute('aria-pressed', String(kinds[i][0] === search.kind)));
    const words = plain(search.text).split(/\s+/).filter(Boolean);
    const found = store.people().filter(row => (!search.kind || row.role === search.kind) && matches(row, words));
    results.replaceChildren(found.length ? el('ul', { class: 'chat-rows' }, found.map(({ role: kind, person }) => el('li', {},
      personLinkEl(ctx, role, kind, person, { class: 'chat-row' }, [
        avatarEl(person, { pink: true }),
        el('div', { class: 'chat-row__copy' }, [
          el('h2', { class: 'person-row__name', text: person.name }),
          metaListEl([t(`demo.${kind}`), cityName(person), ...person.types.map(type => t(`type.${type}`))]),
        ]),
      ]),
    ))) : el('div', { class: 'empty-box', role: 'status' }, [
      el('h2', { class: 'empty-box__title', text: t('search.emptyTitle') }),
      el('p', { class: 'muted-copy', text: t('search.emptyText') }),
    ]));
  };
  input.addEventListener('input', () => {
    search.text = input.value;
    show();
  });
  show();

  return {
    // The box keeps its focus and its text when something changes elsewhere.
    title: t('search.title'), isForm: true, showDemoBar: true, tabs: role, activeTab: 'home',
    content: el('div', {}, [
      el('div', { class: 'top-nav' }, [
        backBtnEl(ctx, `/${role}/home`),
        el('h1', { class: 'top-nav__title', tabindex: '-1', text: t('search.title') }),
      ]),
      el('form', {
        class: 'search-form', role: 'search', novalidate: true, onSubmit: (event) => {
          event.preventDefault();
          input.blur();
        },
      }, [input, el('div', { class: 'chip-wrap', role: 'group', 'aria-label': t('search.title') }, chips)]),
      results,
    ]),
  };
}

// What everybody sees of a brand or an influencer. The account e-mail is not part of it.
export function renderPerson(ctx, role, kind, id) {
  const person = kind === 'brand' ? store.brandById(id) : store.influencerById(id);
  if (!person) return null;
  const isBrand = kind === 'brand';
  const open = isBrand ? store.announcements().filter(ann => ann.brand.id === person.id) : [];

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [backBtnEl(ctx, `/${role}/home`)]),
    el('div', { class: 'profile-hero' }, [
      avatarEl(person, { xl: true, pink: true }),
      el('h1', { class: 'page-title', tabindex: '-1', text: person.name }),
      metaListEl([...person.types.map(type => t(`type.${type}`)), cityName(person)]),
    ]),
    linksSectionEl(ctx, kind, person),
    postsSectionEl(ctx, role, kind, person.id),
    isBrand ? null : el('p', { class: 'applicants-note', text: t('app.statement') }),
    isBrand ? annSectionEl(ctx, role, t('brand.openAnns'), open) : null,
  ]);
  return { title: person.name, isFeed: true, showDemoBar: true, tabs: role, activeTab: 'home', content };
}

export function renderPost(ctx, role, id) {
  const post = store.post(id);
  if (!post) return null;
  return {
    title: t('posts.title'), isFeed: true, showDemoBar: true, tabs: role, activeTab: store.ownsPost(role, id) ? 'profile' : 'home',
    content: el('div', {}, [
      el('div', { class: 'top-nav' }, [
        backBtnEl(ctx, `/${role}/home`),
        el('h1', { class: 'top-nav__title', tabindex: '-1', text: t('posts.title') }),
      ]),
      postCardEl(ctx, role, post, { eager: true, full: true }),
      store.ownsPost(role, id) ? el('div', { class: 'form-body' }, el('button', {
        id: 'post-delete',
        type: 'button',
        class: 'btn btn--secondary',
        text: t('posts.delete'),
        onClick: () => ctx.openSheet('delete', { id }),
      })) : null,
    ]),
  };
}

// Phone cameras make photos of many megabytes, some in a form only Safari reads, with the place inside.
async function preparePhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const { naturalWidth: width, naturalHeight: height } = image;
    if (!width || !height) return { error: 'err.photoOpen' };
    if (file.type === 'image/gif') return { blob: file, ratio: width / height };
    const scale = Math.min(1, PHOTO_SIDE / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const paint = canvas.getContext('2d');
    paint.fillStyle = '#FFFFFF';
    paint.fillRect(0, 0, canvas.width, canvas.height);
    paint.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => { canvas.toBlob(resolve, 'image/jpeg', 0.85); });
    return blob ? { blob, ratio: width / height } : { error: 'err.photoOpen' };
  } catch {
    return { error: 'err.photoOpen' };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function prepareVideo(file) {
  const url = URL.createObjectURL(file);
  const video = el('video', { preload: 'metadata', muted: true, playsinline: true });
  return new Promise(resolve => {
    const timer = setTimeout(() => resolve({ error: 'share.videoOpen' }), 15_000);
    const done = (result) => {
      clearTimeout(timer);
      resolve(result);
    };
    video.addEventListener('loadedmetadata', () => done(video.videoWidth
      ? { blob: file, ratio: video.videoWidth / video.videoHeight } : { error: 'share.videoOpen' }));
    video.addEventListener('error', () => done({ error: 'share.videoOpen' }));
    video.src = url;
  }).finally(() => {
    video.removeAttribute('src');
    video.load();
    releaseUrl(url);
  });
}

async function prepare(file) {
  if (!file.size) return { error: 'chat.emptyFile' };
  if (file.size > MAX_FILE_BYTES) return { error: 'chat.tooBig' };
  if (VIDEO_TYPES.has(file.type)) return prepareVideo(file);
  if (IMAGE_TYPES.has(file.type) || /^image\/hei[cf]$/.test(file.type)) return preparePhoto(file);
  return { error: 'share.wrongType' };
}

export function renderShare(ctx, role) {
  const owner = role === 'brand' ? store.getBrand() : store.getInfluencer();
  // Kept while the screen is redrawn or left for a moment, gone with the page: a file cannot wait in the record.
  if (share?.role !== role || share.ownerId !== owner.id) {
    dropShare();
    share = { role, ownerId: owner.id, text: '', forBrand: '', forName: '', blob: null, ratio: 1, url: null, turn: 0, busy: false, sending: false, screen: null };
  }
  const draft = share;

  const fileErr = el('p', { id: 'sh-file-err', class: 'field__err', role: 'alert' });
  const status = el('span', { class: 'field__hint', role: 'status' });
  const preview = el('div', { class: 'share-preview' });
  const picker = el('input', { id: 'sh-file', type: 'file', accept: 'image/*,video/*', hidden: true });
  const choose = el('button', {
    type: 'button',
    class: 'btn btn--secondary',
    'aria-describedby': fileErr.id,
    onClick: () => {
      document.activeElement?.blur(); // the phone keyboard closes before the picker opens
      picker.click();
    },
  });
  const showFile = () => {
    status.textContent = draft.busy ? t('photo.busy') : '';
    choose.textContent = t(draft.blob ? 'share.change' : 'share.choose');
    preview.hidden = !draft.blob;
    if (!draft.blob) return;
    preview.style.aspectRatio = String(Math.min(1.91, Math.max(0.8, draft.ratio)));
    preview.replaceChildren(draft.blob.type.startsWith('video/')
      ? el('video', { src: `${draft.url}#t=0.001`, controls: true, playsinline: true, preload: 'metadata', 'aria-label': t('share.file') })
      : el('img', { src: draft.url, alt: t('share.file') }));
  };
  showFile();
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file || draft.sending) return;
    draft.turn += 1;
    const { turn } = draft;
    draft.busy = true;
    fileErr.textContent = '';
    showFile();
    const { blob, ratio, error } = await prepare(file);
    if (turn !== draft.turn || draft !== share) return; // another file was picked, or the form is over
    const { screen } = draft; // drawn again meanwhile, for example in another language
    draft.busy = false;
    if (blob) {
      releaseUrl(draft.url);
      Object.assign(draft, { blob, ratio, url: URL.createObjectURL(blob) });
    }
    screen.showFile();
    if (error) screen.fail(error);
  });

  const textErr = el('p', { id: 'sh-text-err', class: 'field__err', role: 'alert' });
  const counter = el('span', { class: 'field__counter' });
  const textInput = el('textarea', {
    id: 'sh-text', name: 'text', class: 'textarea', rows: '3', autocomplete: 'off', placeholder: t('share.textPh'), value: draft.text,
  });
  const showCount = () => {
    const length = [...draft.text.trim()].length;
    counter.textContent = `${length} / ${MAX_TEXT}`;
    counter.classList.toggle('field__counter--over', length > MAX_TEXT);
  };
  showCount();
  textInput.addEventListener('input', () => {
    draft.text = textInput.value;
    showCount();
    if (textErr.textContent && !validate.postText(draft.text)) setFieldError(textInput, textErr, null);
  });

  const nameErr = el('p', { id: 'sh-name-err', class: 'field__err', role: 'alert' });
  const nameInput = el('input', {
    id: 'sh-name', name: 'brand', type: 'text', class: 'input', autocomplete: 'off', enterkeyhint: 'done',
    'aria-label': t('brandJoin.name'), placeholder: t('brandJoin.name'), value: draft.forName,
    onInput: () => {
      draft.forName = nameInput.value;
      if (nameErr.textContent && !validate.name(draft.forName)) setFieldError(nameInput, nameErr, null);
    },
  });
  const brands = store.people().filter(row => row.role === 'brand').map(row => row.person);
  const select = el('select', {
    id: 'sh-for', name: 'forBrand', class: 'input select',
    onChange: () => {
      draft.forBrand = select.value;
      nameInput.hidden = draft.forBrand !== 'other';
      setFieldError(nameInput, nameErr, null);
    },
  }, [
    el('option', { value: '', text: t('share.forNone') }),
    ...brands.map(brand => el('option', { value: brand.id, text: brand.name })),
    el('option', { value: 'other', text: t('share.forOther') }),
  ]);
  select.value = draft.forBrand;
  nameInput.hidden = draft.forBrand !== 'other';

  const publish = el('button', { type: 'submit', form: 'share-form', class: 'btn btn--primary' });
  const showSending = () => {
    publish.disabled = draft.sending;
    choose.disabled = draft.sending;
    publish.textContent = t(draft.sending ? 'share.busy' : 'share.publish');
  };
  showSending();

  const onSubmit = async (event) => {
    event.preventDefault();
    if (draft.sending) return;
    if (draft.busy) {
      status.scrollIntoView({ block: 'nearest' });
      return;
    }
    const named = draft.forBrand === 'other';
    const textError = validate.postText(draft.text);
    const nameError = named ? validate.name(draft.forName) : null;
    fileErr.textContent = draft.blob ? '' : t('share.needFile');
    setFieldError(textInput, textErr, textError, { max: MAX_TEXT });
    setFieldError(nameInput, nameErr, nameError, { max: 60 });
    if (!draft.blob) { goTo({ control: choose, errEl: fileErr }); return; }
    if (textError) { goTo({ control: textInput, errEl: textErr }); return; }
    if (nameError) { goTo({ control: nameInput, errEl: nameErr }); return; }

    document.activeElement?.blur();
    draft.sending = true;
    showSending();
    const error = await store.sharePost(role, {
      text: draft.text.trim(), forBrand: named ? undefined : draft.forBrand, forName: named ? draft.forName.trim() : undefined,
      ratio: draft.ratio,
    }, draft.blob);
    if (draft !== share) return; // the demo started over meanwhile
    draft.sending = false;
    const { screen } = draft;
    const here = screen.content.isConnected;
    if (!error) {
      dropShare();
      ctx.showToast(t('share.done'), { persistNextNav: here });
      if (here) ctx.returnAfterSave(OWN_PAGE[role]);
      return;
    }
    if (here) {
      screen.showSending();
      screen.fail(error);
    } else {
      ctx.showToast(t('share.failed'));
    }
  };

  const content = el('div', {}, [
    el('div', { class: 'top-nav' }, [backBtnEl(ctx, OWN_PAGE[role])]),
    el('div', { class: 'page-head' }, [
      el('h1', { class: 'page-title', tabindex: '-1', text: t('share.title') }),
    ]),
    el('form', { id: 'share-form', class: 'form-body', novalidate: true, onSubmit }, [
      el('div', { class: 'field' }, [
        el('div', { class: 'field__head' }, [
          el('span', { class: 'field__label', text: t('share.file') }), status,
        ]),
        preview, choose, picker, fileErr,
      ]),
      el('div', { class: 'field' }, [
        el('div', { class: 'field__head' }, [
          el('label', { class: 'field__label', for: 'sh-text', text: `${t('share.text')} (${t('common.optional')})` }), counter,
        ]),
        textInput, textErr,
      ]),
      role === 'influencer' ? el('div', { class: 'field' }, [
        el('div', { class: 'field__head' }, [
          el('label', { class: 'field__label', for: 'sh-for', text: t('share.for') }),
          el('span', { class: 'field__hint', text: t('common.optional') }),
        ]),
        select, nameInput, nameErr,
      ]) : null,
    ]),
  ]);

  draft.screen = {
    content, showFile, showSending,
    fail(error) {
      fileErr.textContent = t(error);
      fileErr.scrollIntoView({ block: 'nearest' });
    },
  };

  return {
    title: t('share.title'), isForm: true, showDemoBar: true, tabs: null, content,
    dock: el('div', { class: 'dock' }, el('div', { class: 'dock__inner' }, publish)),
  };
}
