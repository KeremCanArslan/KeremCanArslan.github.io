import { hasContact, hasContactInFileName } from '../contact.js';
import { MAX_FILES, MAX_FILE_BYTES, readFile } from '../chat-files.js';
import { day, number, pick, t, tn } from '../i18n.js';
import { icon } from '../icons.js';
import { SAMPLE_CHAT_PHOTOS } from '../sample.js';
import * as store from '../store.js';
import { avatarEl, el, setFieldError } from '../ui.js';

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/bmp']);
const VIDEO_TYPES = new Set(['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']);
const MAX = store.MAX_MESSAGE_CHARS;

// What is picked and what is on its way in each conversation, as long as this page is open:
// leaving a conversation neither stops a message nor drops its files.
const outboxes = new Map();

function outboxFor(role, id) {
  const key = `${role}:${id}`;
  if (!outboxes.has(key)) {
    outboxes.set(key, { id, round: store.demoRound(), files: [], sending: false, error: null, screen: null });
  }
  return outboxes.get(key);
}

// Declined, withdrawn or started over: the picked files go. One that is on its way tells its own end.
store.subscribe(() => {
  for (const [key, box] of outboxes) {
    if (box.round !== store.demoRound() || (!box.sending && !store.isChatOpen(box.id))) outboxes.delete(key);
  }
});

function time(value) {
  const { lang } = store.getSettings();
  return el('time', {
    datetime: new Date(value).toISOString(),
    class: 'chat-time',
    text: new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { hour: 'numeric', minute: '2-digit' }).format(value),
  });
}

function dayLabel(value) {
  const date = new Date(value);
  const today = new Date();
  if (date.toDateString() === today.toDateString()) return t('chat.today');
  today.setDate(today.getDate() - 1);
  return date.toDateString() === today.toDateString() ? t('chat.yesterday') : day(date);
}

// The hour says something only today.
function listTime(value) {
  const node = time(value);
  if (new Date(value).toDateString() !== new Date().toDateString()) node.textContent = dayLabel(value);
  return node;
}

function sizeLabel(size) {
  const unit = size >= 1_000_000 ? 'megabyte' : size >= 1000 ? 'kilobyte' : 'byte';
  const divisor = unit === 'megabyte' ? 1_000_000 : unit === 'kilobyte' ? 1000 : 1;
  return new Intl.NumberFormat(store.getSettings().lang, {
    style: 'unit', unit, unitDisplay: 'short', maximumFractionDigits: 1,
  }).format(size / divisor);
}

function routeLink(ctx, path, attrs, children) {
  return el('a', {
    ...attrs,
    href: `#${path}`,
    onClick: (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (document.activeElement?.matches('textarea')) document.activeElement.blur();
      ctx.navigate(path);
    },
  }, children);
}

export function openChatLink(ctx, role, id) {
  return routeLink(ctx, `/${role}/chat/${encodeURIComponent(id)}`, {
    class: 'btn btn--primary btn--inline contact-box__chat',
    text: t('app.contact'),
  });
}

export function renderMessages(ctx, role) {
  const chats = store.listChats(role);
  const rows = chats.map(chat => {
    const last = chat.messages.at(-1);
    const preview = last ? pick(last.text) || tn('chat.files', last.files.length) : t('chat.noMessages');
    const path = `/${role}/chat/${encodeURIComponent(chat.id)}`;
    return el('li', {}, routeLink(ctx, path, { class: 'chat-row' }, [
      avatarEl(chat.person, { pink: true }),
      el('div', { class: 'chat-row__copy' }, [
        el('h2', { class: 'chat-row__name', text: chat.person.name }),
        el('p', { class: 'chat-row__brief', text: pick(chat.announcement.title) }),
        el('p', { class: 'chat-row__preview', text: preview }),
      ]),
      el('div', { class: 'chat-row__end' }, [
        listTime(last?.at ?? chat.createdAt),
        chat.unread ? el('span', { class: 'tab__badge chat-row__badge', text: number(chat.unread),
          'aria-label': tn('chat.unread', chat.unread) }) : null,
      ]),
    ]));
  });
  return {
    title: t('tab.messages'), showDemoBar: true, tabs: role, activeTab: 'messages',
    content: [
      el('div', { class: 'page-head page-head--stack' }, [
        el('h1', { class: 'page-title', tabindex: '-1', text: t('tab.messages') }),
      ]),
      rows.length ? el('ul', { class: 'chat-rows' }, rows)
        : el('div', { class: 'empty-box' }, el('p', { class: 'muted-copy', text: t('chat.noChats') })),
    ],
  };
}

export function renderChat(ctx, role, initial, savedScroll, obscured) {
  const id = initial.id;
  const listPath = `/${role}/messages`;
  const profilePath = role === 'brand'
    ? `/brand/a/${encodeURIComponent(initial.announcement.id)}/p/${encodeURIComponent(id)}`
    : `/influencer/brand/${encodeURIComponent(initial.person.id)}`;
  const urls = new Set();
  let disposed = false;
  let transcriptVersion = 0;
  let pendingRead = false;
  let atBottom = savedScroll == null;
  let previousViewportHeight = 0;
  let previousContentHeight = 0;
  let outbox = outboxFor(role, id);
  let { round } = outbox;
  let validationError = outbox.error;
  outbox.error = null;
  let filesError = null;
  let draftError = null;
  let currentLang;
  let currentDay;
  let renderedIds = [];
  let other = initial.person;
  let avatarKey = '';
  const title = el('h1', { class: 'top-nav__title chat-ellipsis', tabindex: '-1' });
  const brief = el('p', { class: 'top-nav__sub chat-ellipsis' });
  const avatar = el('span');
  const profile = routeLink(ctx, profilePath, { class: 'chat-profile' }, [
    avatar,
    el('div', { class: 'top-nav__text' }, [title, brief]),
  ]);
  const back = el('button', {
    type: 'button',
    class: 'icon-btn',
    onClick: () => {
      if (document.activeElement?.matches('textarea')) document.activeElement.blur();
      ctx.goBack(listPath);
    },
  }, icon('back'));
  const history = el('div', { class: 'chat-history', role: 'region', tabindex: '0' });
  const log = el('div', { class: 'chat-log', role: 'log', 'aria-live': 'polite' });
  const empty = el('p', { class: 'chat-empty muted-copy' });
  history.append(empty, log);

  const composer = el('textarea', {
    id: 'chat-message', name: 'message', class: 'textarea chat-message', rows: '1',
    autocomplete: 'off', enterkeyhint: 'send', value: store.getChatDraft(role, id),
  });
  const picker = el('input', { type: 'file', multiple: true, hidden: true });
  const attach = el('button', {
    type: 'button', class: 'icon-btn chat-attach',
    onClick: () => {
      composer.blur();
      // Keep the picker in this user gesture so mobile browsers grant access.
      picker.click();
    },
  }, icon('attach'));
  const send = el('button', { type: 'submit', class: 'btn btn--primary btn--inline chat-send' }, icon('send'));
  const err = el('p', { id: 'chat-message-err', class: 'field__err', 'aria-live': 'polite' });
  const counter = el('p', { class: 'chat-counter muted-copy num' });
  const previews = el('ul', { class: 'chat-previews', hidden: true });
  const progress = el('p', { class: 'chat-progress muted-copy', role: 'status', 'aria-live': 'polite' });
  const form = el('form', { class: 'chat-composer', novalidate: true }, [
    previews, picker,
    el('div', { class: 'chat-compose-row' }, [attach, composer, send]),
    counter, progress, err,
  ]);
  const readOnly = el('p', { class: 'chat-read-only muted-copy', role: 'status', hidden: true });

  const fullPhoto = el('div', { class: 'chat-photo-full' });
  const closePhoto = el('button', { type: 'button', class: 'icon-btn',
    onClick: ctx.closeChatPhoto }, icon('close'));
  const photoDialog = el('dialog', { class: 'chat-photo-dialog' }, [closePhoto, fullPhoto]);
  const photos = new Map();
  let photoId = null;
  let photoTrigger = null;
  function hidePhoto() {
    if (!photoDialog.open) return;
    photoDialog.close();
    fullPhoto.replaceChildren();
    if (!disposed) photoTrigger?.focus({ preventScroll: true });
    photoTrigger = null;
  }
  function syncPhoto(fileId) {
    photoId = fileId;
    const photo = photos.get(photoId);
    if (!photo) { hidePhoto(); return; }
    if (photoDialog.open) return;
    const { zoom, url, name } = photo;
    photoTrigger = zoom;
    photoDialog.setAttribute('aria-label', t('chat.viewPhoto', { name }));
    fullPhoto.replaceChildren(el('img', { src: url, width: 240, height: 135, alt: name }));
    photoDialog.showModal();
  }
  photoDialog.addEventListener('cancel', event => {
    event.preventDefault();
    ctx.closeChatPhoto();
  });
  photoDialog.addEventListener('click', event => {
    if (event.target === photoDialog) ctx.closeChatPhoto();
  });

  const content = el('div', { class: 'chat-screen' }, [
    el('header', { class: 'top-nav top-nav--lined chat-header' }, [back, profile]),
    history, form, readOnly, photoDialog,
  ]);

  const bottom = () => history.scrollHeight - history.clientHeight - history.scrollTop <= 24;
  const scrollToBottom = () => { history.scrollTop = history.scrollHeight; };

  function markRead() {
    if (pendingRead || disposed || obscured() || document.hidden || !atBottom) return;
    const chat = store.getChat(role, id);
    if (!chat?.unread) return;
    pendingRead = true;
    const showReadFailure = () => { if (!disposed) ctx.showToast(t('err.notSaved')); };
    store.markChatRead(role, id, chat.messages.length).then(result => {
      if (result === null) showReadFailure();
    }).catch(showReadFailure).finally(() => { pendingRead = false; });
  }

  function listChanged() {
    previousViewportHeight = history.clientHeight;
    previousContentHeight = history.scrollHeight;
    if (atBottom) scrollToBottom();
    queueMicrotask(markRead);
  }

  const layoutChanged = () => history.clientHeight !== previousViewportHeight || history.scrollHeight !== previousContentHeight;
  const observer = new ResizeObserver(() => {
    if (!disposed && content.isConnected && layoutChanged()) listChanged();
  });
  observer.observe(history);
  observer.observe(log);
  history.addEventListener('scroll', () => {
    // Layout changes can emit scroll before the resize callback.
    if (layoutChanged()) return;
    atBottom = bottom();
    markRead();
  }, { passive: true });
  history.addEventListener('click', () => composer.blur());
  document.addEventListener('visibilitychange', markRead);

  function renderError() {
    setFieldError(composer, err, validationError || filesError || draftError, { max: MAX });
  }

  function renderCounter() {
    const left = MAX - [...composer.value].length;
    counter.hidden = left > 100;
    counter.textContent = left <= 100 ? t('chat.remaining', { n: number(left) }) : '';
  }

  function renderPreviews(focusIndex = null) {
    const { files, sending } = outbox;
    previews.replaceChildren(...files.map((file, index) => el('li', { class: 'chat-preview' }, [
      icon('file', 16),
      el('span', { class: 'chat-preview__name chat-ellipsis', text: file.name, title: file.name }),
      el('span', { class: 'chat-file-size', text: sending ? t('chat.sending') : sizeLabel(file.size) }),
      el('button', { type: 'button', class: 'icon-btn', disabled: sending,
        'aria-label': t('chat.remove', { name: file.name }),
        onClick: () => {
          outbox.files = files.filter((_, i) => i !== index);
          filesError = null;
          renderError();
          renderPreviews(index);
        },
      }, icon('close', 16)),
    ])));
    previews.hidden = !files.length;
    if (focusIndex !== null) (previews.querySelectorAll('button')[Math.min(focusIndex, files.length - 1)] ?? attach)
      .focus({ preventScroll: true });
  }

  let progressTimer = null;
  function renderSending() {
    const { sending } = outbox;
    attach.disabled = sending;
    send.disabled = sending;
    send.setAttribute('aria-label', t(sending ? 'chat.sending' : 'chat.send'));
    clearTimeout(progressTimer);
    progress.textContent = '';
    // A text is gone at once: no line that only flashes.
    if (sending) progressTimer = setTimeout(() => { progress.textContent = t('chat.sending'); }, 200);
    renderPreviews();
  }

  picker.addEventListener('change', () => {
    const picked = [...picker.files];
    picker.value = '';
    if (!picked.length || outbox.sending) return;
    filesError = outbox.files.length + picked.length > MAX_FILES ? 'chat.tooMany'
      : picked.some(file => !file.size) ? 'chat.emptyFile'
        : picked.some(file => file.size > MAX_FILE_BYTES) ? 'chat.tooBig'
          : picked.some(file => hasContactInFileName(file.name)) ? 'chat.fileName' : null;
    if (!filesError) {
      outbox.files = [...outbox.files, ...picked];
      renderPreviews();
    }
    renderError();
  });

  function persistDraft() {
    const result = ctx.silentStore(() => store.setChatDraft(role, id, composer.value));
    draftError = result === null ? 'err.notSaved' : null;
  }

  composer.addEventListener('input', event => {
    if (event.isComposing) return;
    const chars = [...composer.value];
    if (chars.length > MAX) {
      const pos = composer.selectionStart;
      composer.value = chars.slice(0, MAX).join('');
      composer.setSelectionRange(pos, pos);
    }
    persistDraft();
    renderCounter();
    if (validationError && (validationError !== 'err.contact' || !hasContact(composer.value))) validationError = null;
    renderError();
  });
  composer.addEventListener('compositionend', () => composer.dispatchEvent(new Event('input')));

  let shiftEnter = false;
  composer.addEventListener('keydown', (event) => {
    shiftEnter = event.key === 'Enter' && event.shiftKey;
    if (event.key !== 'Enter' || shiftEnter || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    form.requestSubmit();
  });
  // A mobile keyboard with a Send action can insert the line break without a keydown.
  composer.addEventListener('beforeinput', event => {
    if (!['insertLineBreak', 'insertParagraph'].includes(event.inputType)
      || shiftEnter || event.isComposing || !event.cancelable) {
      shiftEnter = false;
      return;
    }
    event.preventDefault();
    form.requestSubmit();
  });
  send.addEventListener('mousedown', event => {
    if (document.activeElement === composer) event.preventDefault();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const box = outbox;
    if (box.sending || form.hidden || (!composer.value.trim() && !box.files.length)) return;
    const draft = composer.value;
    const { name } = other;
    box.sending = true;
    renderSending();
    const error = await store.sendChat(role, id, draft, box.files);
    box.sending = false;
    if (box.round !== store.demoRound()) return;
    if (!error) box.files = [];
    if (!store.isChatOpen(id)) outboxes.delete(`${role}:${id}`);
    // The conversation may have been left, or opened again since.
    if (box.screen) {
      box.screen.finish(draft, error);
    } else if (error) {
      box.error = error;
      ctx.showToast(t('chat.notSent', { name }));
    }
  });

  function finish(draft, error) {
    validationError = error;
    if (!error) {
      if (draft && composer.value.startsWith(draft)) {
        const { selectionStart, selectionEnd, selectionDirection } = composer;
        composer.value = composer.value.slice(draft.length);
        composer.setSelectionRange(Math.max(0, selectionStart - draft.length),
          Math.max(0, selectionEnd - draft.length), selectionDirection);
      }
      filesError = null;
      draftError = null;
      atBottom = true;
      listChanged();
    }
    renderSending();
    renderCounter();
    renderError();
  }

  // After "declined" or a new start the outbox is another one.
  function attachOutbox() {
    const current = outboxFor(role, id);
    if (current !== outbox) {
      outbox = current;
      validationError = null;
      filesError = null;
      if (outbox.round !== round) {
        round = outbox.round;
        composer.value = store.getChatDraft(role, id);
      }
      renderSending();
      renderCounter();
      renderError();
    }
    outbox.screen = { finish };
  }

  function makeUrl(blob) {
    const url = URL.createObjectURL(blob);
    urls.add(url);
    return url;
  }

  function releaseUrls() {
    for (const video of log.querySelectorAll('video')) {
      video.removeAttribute('src');
      video.load();
    }
    // Safari asks for a photo a moment after it is shown, even when the screen is already gone.
    const old = [...urls];
    urls.clear();
    setTimeout(() => { for (const url of old) URL.revokeObjectURL(url); }, 10_000);
  }

  function attachment(file) {
    const card = el('div', { class: 'chat-attachment' });
    const version = transcriptVersion;
    const photo = file.id === `photo-${id}` && SAMPLE_CHAT_PHOTOS[id]?.photo;
    const name = el('span', { class: 'chat-file__name', text: file.name });
    const size = el('span', { class: 'chat-file-size', text: sizeLabel(file.size) });
    const label = el('span', { class: 'chat-file__label' }, [name, size]);
    const download = (blob) => {
      // Force a download even for document formats that could run active content.
      const url = makeUrl(blob.slice(0, blob.size, 'application/octet-stream'));
      card.replaceChildren(el('a', { class: 'chat-file', href: url, download: file.name,
        'aria-label': t('chat.download', { name: file.name }) }, [icon('file', 18), label, icon('download', 16)]));
      listChanged();
    };
    const unavailable = () => {
      if (disposed || version !== transcriptVersion) return;
      label.append(el('span', { class: 'chat-file-size chat-file__notice', text: t('chat.fileMissing') }));
      card.replaceChildren(el('div', { class: 'chat-file' }, [icon('file', 18), label]));
      listChanged();
    };
    card.append(el('div', { class: 'chat-file' }, [icon('file', 18), label]));
    readFile(file.id, photo).then(blob => {
      if (disposed || version !== transcriptVersion) return;
      if (!(blob instanceof Blob)) { unavailable(); return; }
      if (!IMAGE_TYPES.has(file.type) && !VIDEO_TYPES.has(file.type)) { download(blob); return; }
      const url = makeUrl(blob);
      const fallback = () => {
        if (disposed || version !== transcriptVersion) return;
        URL.revokeObjectURL(url);
        urls.delete(url);
        photos.delete(file.id);
        download(blob);
      };
      if (IMAGE_TYPES.has(file.type)) {
        const image = el('img', { width: 240, height: 135, alt: file.name, decoding: 'async', onError: fallback, src: url });
        const zoom = el('button', {
          type: 'button', class: 'chat-image',
          'aria-label': t('chat.viewPhoto', { name: file.name }),
          onClick: () => {
            composer.blur();
            ctx.openChatPhoto(file.id);
          },
        }, image);
        card.replaceChildren(zoom);
        photos.set(file.id, { zoom, url, name: file.name });
        if (photoId === file.id) syncPhoto(file.id);
      } else {
        const video = el('video', {
          width: 240, height: 135, controls: true, playsinline: true, preload: 'metadata',
          'aria-label': file.name, onError: fallback,
        });
        if (!video.canPlayType(file.type)) { fallback(); return; }
        video.addEventListener('loadedmetadata', () => {
          if (disposed || version !== transcriptVersion || video.videoHeight <= video.videoWidth || !video.videoWidth) return;
          video.style.setProperty('--chat-video-ratio', video.videoWidth / video.videoHeight);
          video.classList.add('chat-video--portrait');
          listChanged();
        });
        // WebKit shows no frame before playback unless the address asks for a moment.
        video.src = `${url}#t=0.001`;
        card.replaceChildren(video);
      }
      listChanged();
    }).catch(unavailable);
    return card;
  }

  function renderMessage(message) {
    const mine = message.from === role;
    const date = new Date(message.at).toDateString();
    if (date !== currentDay) {
      log.append(el('p', { class: 'chat-day', text: dayLabel(message.at) }));
      currentDay = date;
    }
    const text = pick(message.text);
    const entry = el('div', { class: `chat-entry${mine ? ' chat-entry--mine' : ''}`, dataset: { message: message.id } }, [
      el('span', { class: 'sr-only', text: mine ? t('chat.you') : other.name }),
      text ? el('p', { class: 'chat-text', text }) : null,
      ...message.files.map(attachment),
      time(message.at),
    ]);
    log.append(entry);
    renderedIds.push(message.id);
  }

  function refresh(chat) {
    const lang = store.getSettings().lang;
    const languageChanged = currentLang !== lang;
    other = chat.person;
    const previousScroll = history.scrollTop;
    const newAvatar = other.photo || other.avatar || other.name;
    if (newAvatar !== avatarKey || languageChanged) {
      avatar.replaceChildren(avatarEl(other, { pink: true }));
      avatarKey = newAvatar;
    }
    title.textContent = other.name;
    brief.textContent = pick(chat.announcement.title);
    profile.setAttribute('aria-label', t('chat.profile', { name: other.name }));
    profile.title = other.name;
    brief.title = brief.textContent;

    if (languageChanged) {
      back.setAttribute('aria-label', t('common.back'));
      closePhoto.setAttribute('aria-label', t('common.close'));
      attach.setAttribute('aria-label', t('chat.attach'));
      composer.setAttribute('aria-label', t('chat.message'));
      composer.placeholder = t('chat.placeholder');
      readOnly.textContent = t(role === 'brand' ? 'chat.readOnlyBrand' : 'chat.readOnly');
      empty.textContent = t('chat.noMessages');
      renderSending();
      renderCounter();
      renderError();
    }
    attachOutbox();
    history.setAttribute('aria-label', t('chat.history', { name: other.name }));
    empty.hidden = chat.messages.length > 0;
    if (!chat.active && !form.hidden) composer.blur();
    readOnly.hidden = chat.active;
    form.hidden = !chat.active;

    const reset = languageChanged || renderedIds.some((messageId, i) => chat.messages[i]?.id !== messageId);
    if (reset) {
      hidePhoto();
      if (ctx.lockedRole) photoId = null;
      photos.clear();
      transcriptVersion++;
      releaseUrls();
      log.replaceChildren();
      renderedIds = [];
      currentDay = undefined;
    }
    for (const message of chat.messages.slice(renderedIds.length)) renderMessage(message);
    currentLang = lang;
    if (!atBottom) history.scrollTop = previousScroll;
    listChanged();
  }

  return {
    title: initial.person.name, showDemoBar: false, tabs: null, content, refresh, markRead, syncPhoto,
    mounted() {
      if (!atBottom) history.scrollTop = savedScroll;
      listChanged();
    },
    dispose() {
      disposed = true;
      outbox.screen = null;
      clearTimeout(progressTimer);
      composer.blur();
      hidePhoto();
      observer.disconnect();
      document.removeEventListener('visibilitychange', markRead);
      releaseUrls();
      return atBottom ? null : history.scrollTop;
    },
  };
}
