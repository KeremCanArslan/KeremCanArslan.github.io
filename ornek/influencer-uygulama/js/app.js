import { APP_NAME, OWN_PAGE } from './config.js';
import { pick, t, tn } from './i18n.js';
import * as store from './store.js';
import { icon } from './icons.js';
import { avatarEl, el } from './ui.js';
import { renderSheetContent } from './sheets.js';
import { mountStage } from './stage.js';
import { renderChat, renderMessages } from './screens/chat.js';
import { renderNotFound, renderWelcome } from './screens/welcome.js';
import {
  clearBrandUiState, renderBrandAccount, renderBrandApplicant, renderBrandDetail, renderBrandJoin, renderBrandMine,
  renderBrandPlan, renderBrandPosted,
} from './screens/brand.js';
import { isPostStep1Valid, isPostStep2Valid, postDraftKey, renderPostStep } from './screens/post.js';
import {
  clearInfluencerUiState, isInfJoinStep1Valid, renderAnnouncement, renderInfApplications,
  renderInfFind, renderInfJoinStep1, renderInfJoinStep2, renderInfProfile, renderInfProfileEdit,
  renderInfSent,
} from './screens/influencer.js';
import {
  clearSocialUiState, renderHome, renderNotices, renderPerson, renderPost, renderSearch, renderShare,
} from './screens/social.js';

store.init();

const root = document.getElementById('root');
const params = new URLSearchParams(location.search);
const viewParam = params.get('view'); // 'app' | 'brand' | 'influencer' | null

const TAB_ROOTS = new Set([
  '/brand/home',
  '/influencer/home',
  '/brand/mine',
  '/brand/account',
  '/brand/messages',
  '/influencer/find',
  '/influencer/applications',
  '/influencer/profile',
  '/influencer/messages',
]);

function flatText(str) {
  return String(str || '').replace(/\s*\n+\s*/g, ' ').trim();
}

function parseHash(rawHash, defaultPath) {
  const clean = (rawHash || '').replace(/^#/, '');
  if (!clean) return { path: defaultPath, query: new URLSearchParams() };
  const qIndex = clean.indexOf('?');
  const path = (qIndex === -1 ? clean : clean.slice(0, qIndex)) || defaultPath;
  const query = new URLSearchParams(qIndex === -1 ? '' : clean.slice(qIndex + 1));
  return { path, query };
}

function buildHash(path, query) {
  const qs = query ? query.toString() : '';
  return `#${path}${qs ? `?${qs}` : ''}`;
}

// prev: hash of the entry right before this one, null when unknown
function makeHistoryState(idx, sheet, prev, photo) {
  return { briefinaIdx: idx, briefinaSheet: Boolean(sheet), briefinaPrev: prev ?? null, briefinaPhoto: photo ?? null };
}

function inside(box, x, y) {
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
}

// Returns null for an address that cannot be decoded.
function safeDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return null;
  }
}

const JOIN_INFLUENCER = /^\/influencer\/join(?:\/2)?$/;
const CHAT_PATH = /^\/(brand|influencer)\/chat(?:\/(.*))?$/;

// Safari pans the visual viewport over the app when its on-screen keyboard opens.
if (navigator.maxTouchPoints > 0 && CSS.supports('-webkit-touch-callout', 'none')) {
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) meta.content = meta.content.replace('resizes-content', 'resizes-visual');
}

function mountPhoneApp(container, lockedRole) {
  const isLocked = Boolean(lockedRole);
  const defaultPath = lockedRole === 'brand'
    ? '/brand/home'
    : lockedRole === 'influencer'
      ? '/influencer/home'
      : '/';

  // Locked phones always need an account. Returns true when one had to be opened.
  const ensureLockedAccount = () => {
    if (lockedRole === 'brand' && !store.getBrand()) return store.useSampleBrand({ byItself: true });
    if (lockedRole === 'influencer' && !store.getInfluencer()) return store.useSampleInfluencer({ byItself: true });
    return false;
  };
  ensureLockedAccount();

  let filters = {};
  let currentPath = null;
  let currentQuery = new URLSearchParams();
  let currentScreen = null;
  let currentSheet = null;
  let sheetTrigger = null;
  let suppressStoreEvents = 0;
  let missedExternalChange = false;
  let renderedAccount = null;
  let lastLang = store.getSettings().lang;
  let justPosted = false;

  // Navigation state: internal stack for locked phones, history.state seq for unlocked
  const internalStack = [];
  const scrollByTabRoot = new Map();
  const scrollByIdx = new Map();
  const scrollByChat = new Map();
  let histIdx = 0;

  if (!isLocked) {
    const initParsed = parseHash(location.hash, defaultPath);
    if (typeof history.state?.briefinaIdx === 'number') {
      histIdx = history.state.briefinaIdx;
    } else {
      histIdx = 0;
      history.replaceState(makeHistoryState(0, initParsed.query.get('sheet')), '', location.href);
    }
  }

  // Pausable toast state
  let toastTimer = null;
  let toastRemaining = 0;
  let toastStartedAt = 0;
  let toastPaused = false;
  let keepToastOnNextNav = false;

  const demoBarEl = el('div', { class: 'demo-bar' });
  const accountStripEl = el('div', { class: 'account-strip', hidden: true });
  const scrollEl = el('main', { class: 'app-scroll', id: 'main-content' });
  const dockSlot = el('div');
  const tabBarSlot = el('div');
  const toastHost = el('div', {
    class: 'toast-host',
    role: 'status',
    'aria-live': 'polite',
    'aria-atomic': 'true',
  });
  const noticeHost = el('div', { class: 'notice-host', role: 'status', 'aria-live': 'polite' });
  const dialogEl = el('dialog', { class: 'sheet' });

  const shell = el('div', { class: 'app-shell' }, [
    demoBarEl,
    accountStripEl,
    scrollEl,
    dockSlot,
    tabBarSlot,
    toastHost,
    noticeHost,
    dialogEl,
  ]);
  container.replaceChildren(shell);

  const setThemeColor = (hex) => {
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', hex);
  };

  const clearToast = () => {
    clearTimeout(toastTimer);
    toastTimer = null;
    toastRemaining = 0;
    toastPaused = false;
    keepToastOnNextNav = false;
    toastHost.replaceChildren();
    toastPlace = null;
    toastHost.style.top = '';
    toastHost.style.bottom = '';
  };

  // Where the toast is: null at the bottom, 'bars' under the top bars and the notice, or a distance from the top.
  let toastPlace = null;

  // The toast stays at the bottom unless it covers a visible button or link. Then it goes under the top bars, or
  // between them if both places are taken: wherever it covers least. Buttons count before links, decisions before all.
  const placeToast = ({ isFirst = false, isScroll = false } = {}) => {
    const toast = toastHost.firstElementChild;
    if (!toast) return;
    const { left, right, height } = toast.getBoundingClientRect();
    const actionBox = toast.querySelector('.toast__btn')?.getBoundingClientRect();
    const moveTo = (top) => {
      toastHost.style.top = top === null ? '' : `${top}px`;
      toastHost.style.bottom = top === null ? '' : 'auto';
    };
    moveTo(null);
    const lowest = toast.getBoundingClientRect().top;
    const view = scrollEl.getBoundingClientRect();
    // A new screen slides up into its place: what counts is where it ends.
    const screen = scrollEl.querySelector('.screen');
    const slide = screen ? new DOMMatrixReadOnly(getComputedStyle(screen).transform).m42 : 0;
    const header = scrollEl.querySelector('.top-nav, .page-head, .welcome__head'); // it scrolls with the content
    const barEnds = [header && header.getBoundingClientRect().bottom - slide,
      noticeHost.firstElementChild && noticeHost.getBoundingClientRect().bottom].filter(Boolean);
    const highest = Math.min(lowest, Math.max(view.top, ...barEnds) + 8);

    const targets = [...shell.querySelectorAll('.app-scroll :is(button, a), .dock :is(button, a)')].map(node => {
      const box = node.getBoundingClientRect();
      const isInView = scrollEl.contains(node);
      return {
        width: Math.min(right, box.right) - Math.max(left, box.left),
        top: isInView ? Math.max(box.top - slide, view.top) : box.top,
        bottom: isInView ? Math.min(box.bottom - slide, view.bottom) : box.bottom,
        size: box.width,
        weight: !node.matches('button, .btn') ? 0 : isInView && node.closest('.btn-row') ? 100 : 1,
      };
    }).filter(target => target.width > 0 && target.bottom > target.top);

    const coveredAt = (top) => {
      const covered = { buttons: 0, links: 0 };
      for (const target of targets) {
        const area = target.width * (Math.min(top + height, target.bottom) - Math.max(top, target.top));
        if (area < 1) continue;
        const share = area / (target.size * (target.bottom - target.top));
        if (target.weight) covered.buttons += target.weight * area;
        else if (share >= 0.25) covered.links += share; // a large card stays easy to tap
      }
      return covered;
    };
    const isLess = (a, b) => a.buttons < b.buttons || (a.buttons === b.buttons && a.links < b.links);

    const topOf = (place) => (place === null ? lowest : place === 'bars' ? highest : Math.min(lowest, Math.max(highest, place)));
    const current = toastPlace;
    let best = coveredAt(topOf(current));
    // It does not move without a reason, and a list that scrolls by moves it only for a button.
    if (best.buttons || (best.links && !isScroll)) {
      const between = [8, 4].flatMap(gap => targets
        .flatMap(target => [target.bottom + gap, target.top - height - gap])
        .filter(top => top > highest && top < lowest)
        .sort((a, b) => b - a));
      for (const place of [null, 'bars', ...between]) {
        const covered = coveredAt(topOf(place));
        if (isLess(covered, best)) [toastPlace, best] = [place, covered];
      }
    }
    moveTo(toastPlace === null ? null : topOf(toastPlace));
    // A later move can pull Undo away and put a decision button under the finger.
    if (!isFirst && actionBox && toastPlace !== current) {
      leftByToast = { box: actionBox, until: performance.now() + 400 };
    }
  };

  let placeFrame = 0;
  let isOnlyScroll = true;
  const queuePlaceToast = (event) => {
    if (event?.type !== 'scroll') isOnlyScroll = false;
    cancelAnimationFrame(placeFrame);
    placeFrame = requestAnimationFrame(() => {
      placeToast({ isScroll: isOnlyScroll });
      isOnlyScroll = true;
    });
  };
  scrollEl.addEventListener('scroll', queuePlaceToast, { passive: true });
  window.addEventListener('resize', queuePlaceToast);

  const startToastTimer = () => {
    if (toastPaused || toastRemaining <= 0) return;
    clearTimeout(toastTimer);
    toastStartedAt = Date.now();
    toastTimer = setTimeout(() => {
      clearToast();
    }, toastRemaining);
  };

  const pauseToastTimer = () => {
    if (toastPaused || !toastTimer) return;
    toastPaused = true;
    clearTimeout(toastTimer);
    toastTimer = null;
    toastRemaining = Math.max(0, toastRemaining - (Date.now() - toastStartedAt));
  };

  const resumeToastTimer = () => {
    if (!toastPaused) return;
    toastPaused = false;
    if (toastRemaining <= 0) clearToast();
    else startToastTimer();
  };

  // Where the mouse was before the current event.
  let mouseAt = null;
  const onMouseMove = (e) => {
    if (e.pointerType === 'mouse') mouseAt = { x: e.clientX, y: e.clientY };
  };
  document.addEventListener('pointermove', onMouseMove, true);
  document.addEventListener('pointerdown', onMouseMove, true);

  const showToast = (message, { actionLabel = null, onAction = null, persistNextNav = false } = {}) => {
    clearToast();
    keepToastOnNextNav = Boolean(persistNextNav);

    const actions = [];
    if (actionLabel && onAction) {
      actions.push(el('button', {
        type: 'button',
        class: 'toast__btn',
        text: actionLabel,
        onClick: () => {
          holdTaps();
          clearToast();
          onAction();
        },
      }));
      actions.push(el('button', {
        type: 'button',
        class: 'toast__close',
        'aria-label': t('common.close'),
        onClick: () => {
          holdTaps();
          clearToast();
        },
      }, icon('close', 16)));
    }

    const toastEl = el('div', { class: 'toast' }, [
      el('span', { text: message }),
      actions.length ? el('div', { class: 'toast__actions' }, actions) : null,
    ]);

    let hovered = false;
    let touched = false;
    let focused = false;
    const syncPause = () => {
      if (hovered || touched || focused) pauseToastTimer();
      else resumeToastTimer();
    };

    // Only a mouse that comes to the toast holds it: after "Accept" the toast opens under the mouse,
    // and nobody has to move away for it to close.
    toastEl.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      const { x, y } = mouseAt ?? { x: -1, y: -1 };
      hovered = !inside(toastEl.getBoundingClientRect(), x, y);
      syncPause();
    });
    toastEl.addEventListener('pointerleave', () => { hovered = false; syncPause(); });
    toastEl.addEventListener('touchstart', () => { touched = true; syncPause(); }, { passive: true });
    toastEl.addEventListener('touchend', () => { touched = false; syncPause(); }, { passive: true });
    toastEl.addEventListener('touchcancel', () => { touched = false; syncPause(); }, { passive: true });
    toastEl.addEventListener('focusin', () => { focused = true; syncPause(); });
    toastEl.addEventListener('focusout', (e) => {
      focused = Boolean(e.relatedTarget && toastEl.contains(e.relatedTarget));
      syncPause();
    });

    toastHost.replaceChildren(toastEl);
    placeToast({ isFirst: true });
    queuePlaceToast();
    toastRemaining = actionLabel ? 8000 : 3500;
    startToastTimer();
  };

  const releaseStoreEvents = () => {
    suppressStoreEvents--;
    // A silent write also reads the newest record: what another window added still has to be drawn.
    if (suppressStoreEvents === 0 && missedExternalChange) {
      missedExternalChange = false;
      queueMicrotask(() => onStoreChange(true));
    }
  };

  const silentStore = (fn) => {
    suppressStoreEvents++;
    try {
      return fn();
    } finally {
      releaseStoreEvents();
    }
  };

  // For a change that takes a moment and moves on by itself when it is done.
  const quietly = async (fn) => {
    suppressStoreEvents++;
    try {
      return await fn();
    } finally {
      releaseStoreEvents();
    }
  };

  // A new announcement comes down from the top like the notifications of the phone. It never takes the focus.
  let noticeTimer = null;
  const hideNotice = () => {
    clearTimeout(noticeTimer);
    noticeTimer = null;
    noticeHost.replaceChildren();
  };
  const checkNotice = () => {
    if (activeRoleForPath(currentPath || '') !== 'influencer') {
      hideNotice();
      return;
    }
    if (document.querySelector('dialog[open]')) {
      // It would lie behind the sheet.
      if (!noticeTimer) noticeTimer = setTimeout(() => { noticeTimer = null; checkNotice(); }, 1000);
      return;
    }
    const ann = silentStore(store.takeNotice);
    if (ann) showNotice(ann);
  };
  // Leaves the way it came.
  const sendNoticeUp = () => {
    const card = noticeHost.firstElementChild;
    if (!card || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hideNotice();
      return;
    }
    card.animate({ translate: ['0 0', '0 -140%'] }, { duration: 160, easing: 'ease-out', fill: 'forwards' })
      .addEventListener('finish', () => { if (card.isConnected) hideNotice(); });
  };
  const showNotice = (ann) => {
    hideNotice();
    let startY = null;
    let swiped = false;
    const card = el('div', {
      class: 'notice',
      onPointerdown: (e) => {
        startY = e.clientY;
        swiped = false;
      },
      onPointermove: (e) => {
        if (startY === null) return;
        const up = Math.min(0, e.clientY - startY);
        if (up < -8) swiped = true;
        card.style.transform = `translateY(${up}px)`;
      },
      onPointerup: (e) => {
        if (startY !== null && e.clientY - startY < -24) sendNoticeUp();
        else card.style.transform = '';
        startY = null;
      },
      onPointercancel: () => {
        startY = null;
        card.style.transform = '';
      },
    }, [
      el('button', {
        type: 'button',
        class: 'notice__open',
        onClick: () => {
          if (swiped) return;
          hideNotice();
          document.activeElement?.blur();
          navigate(`/influencer/a/${encodeURIComponent(ann.id)}`);
        },
      }, [
        avatarEl(ann.brand, { pink: true }),
        el('span', { class: 'notice__copy' }, [
          el('span', { class: 'notice__text', text: t('notice.text', { brand: ann.brand.name }) }),
          el('span', { class: 'notice__title', text: pick(ann.title) }),
        ]),
      ]),
      el('button', {
        type: 'button', class: 'icon-btn', 'aria-label': t('common.close'), onClick: hideNotice,
      }, icon('close', 18)),
    ]);
    noticeHost.append(card);
    queuePlaceToast();
    noticeTimer = setTimeout(sendNoticeUp, 5000);
  };

  const saveCurrentScroll = () => {
    if (!currentPath) return;
    if (TAB_ROOTS.has(currentPath)) {
      scrollByTabRoot.set(currentPath, scrollEl.scrollTop);
    }
    if (!isLocked) {
      scrollByIdx.set(histIdx, scrollEl.scrollTop);
    }
  };

  const replaceEntry = (target, sheet) => {
    const entry = isLocked ? null : makeHistoryState(histIdx, sheet, history.state?.briefinaPrev);
    history.replaceState(entry, '', target);
  };

  const pushEntry = (target, sheet, photo) => {
    const prev = buildHash(currentPath || defaultPath, currentQuery);
    histIdx += 1;
    history.pushState(makeHistoryState(histIdx, sheet, prev, photo), '', target);
  };

  const previousHash = () => {
    if (!isLocked) return histIdx > 0 ? history.state?.briefinaPrev ?? null : null;
    const prev = internalStack[internalStack.length - 1];
    return prev ? buildHash(prev.path, new URLSearchParams(prev.queryStr)) : null;
  };

  const navigate = (path, queryObj = null, { replace = false, force = false, focusHeading = true } = {}) => {
    saveCurrentScroll();
    const q = new URLSearchParams();
    if (queryObj) {
      for (const [k, v] of Object.entries(queryObj)) {
        if (v != null && v !== '') q.set(k, String(v));
      }
    }
    const target = buildHash(path, q);
    const currentTarget = currentPath ? buildHash(currentPath, currentQuery) : null;

    if (isLocked) {
      if (!replace && currentPath && target !== currentTarget) {
        internalStack.push({
          path: currentPath,
          queryStr: currentQuery.toString(),
          scrollTop: scrollEl.scrollTop,
        });
      }
      replaceEntry(target);
      handleRoute({ direction: replace ? 'replace' : 'forward', force, focusHeading });
      return;
    }

    if (replace || location.hash === target) {
      replaceEntry(target, q.get('sheet'));
      handleRoute({ direction: 'replace', force, focusHeading });
    } else {
      pushEntry(target, q.get('sheet'));
      handleRoute({ direction: 'forward' });
    }
  };

  const goBack = (fallbackPath) => {
    if (isLocked) {
      if (internalStack.length > 0) {
        saveCurrentScroll();
        const prev = internalStack.pop();
        replaceEntry(buildHash(prev.path, new URLSearchParams(prev.queryStr)));
        handleRoute({ direction: 'back', restoreScroll: prev.scrollTop });
      } else {
        navigate(fallbackPath, null, { replace: true });
      }
      return;
    }

    if (histIdx > 0) {
      history.back();
    } else {
      navigate(fallbackPath, null, { replace: true });
    }
  };

  // Leaves a finished form for the screen it was opened from, without listing that screen twice.
  const returnTo = (path) => {
    if (previousHash() === buildHash(path, null)) goBack(path);
    else navigate(path, null, { replace: true });
  };

  // What was just shared is the first thing on the home screens.
  const homeFromTop = () => {
    scrollByTabRoot.delete('/brand/home');
    scrollByTabRoot.delete('/influencer/home');
  };

  // After saving, the visitor's own page opens at its top, where the change shows.
  const returnAfterSave = (path) => {
    homeFromTop();
    if (TAB_ROOTS.has(path)) {
      scrollByTabRoot.delete(path);
      if (previousHash() === buildHash(path, null)) {
        if (isLocked) internalStack[internalStack.length - 1].scrollTop = 0;
        else scrollByIdx.delete(histIdx - 1);
      }
    }
    returnTo(path);
  };

  const openSheet = (name, extra = {}) => {
    sheetTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const basePath = currentPath || defaultPath;
    const q = new URLSearchParams(currentQuery);
    q.set('sheet', name);
    q.delete('id');
    for (const [k, v] of Object.entries(extra)) {
      if (v != null) q.set(k, String(v));
    }
    const target = buildHash(basePath, q);

    if (isLocked) {
      internalStack.push({
        path: basePath,
        queryStr: currentQuery.toString(),
        scrollTop: scrollEl.scrollTop,
      });
      replaceEntry(target);
      handleRoute({ direction: 'forward' });
      return;
    }

    saveCurrentScroll();
    pushEntry(target, true);
    handleRoute({ direction: 'forward' });
  };

  const replaceSheet = (name, extra = {}) => {
    const basePath = currentPath || defaultPath;
    const q = new URLSearchParams(currentQuery);
    q.set('sheet', name);
    q.delete('id');
    for (const [k, v] of Object.entries(extra)) {
      if (v != null) q.set(k, String(v));
    }
    replaceEntry(buildHash(basePath, q), true);
    handleRoute({ direction: 'replace' });
  };

  const closeSheet = () => {
    if (!currentSheet) return;
    holdTaps();
    if (isLocked) {
      if (internalStack.length > 0) {
        const prev = internalStack.pop();
        replaceEntry(buildHash(prev.path, new URLSearchParams(prev.queryStr)));
        handleRoute({ direction: 'back', restoreScroll: prev.scrollTop });
      } else {
        const q = new URLSearchParams(currentQuery);
        q.delete('sheet');
        q.delete('id');
        replaceEntry(buildHash(currentPath || defaultPath, q));
        handleRoute({ direction: 'replace' });
      }
      return;
    }

    if (history.state?.briefinaSheet === true && histIdx > 0) {
      history.back();
    } else {
      const q = new URLSearchParams(currentQuery);
      q.delete('sheet');
      q.delete('id');
      replaceEntry(buildHash(currentPath || defaultPath, q), false);
      handleRoute({ direction: 'replace' });
    }
  };

  const closeSheetAndGo = (path) => {
    if (dialogEl.open) dialogEl.close();
    currentSheet = null;
    navigate(path, null, { replace: true });
  };

  const finishApply = (annId) => {
    if (dialogEl.open) dialogEl.close();
    currentSheet = null;
    navigate(`/influencer/sent/${annId}`, null, { replace: true });
  };

  // Everything this phone remembers outside the store, then a fresh first screen.
  const resetToStart = ({ focusHeading }) => {
    if (dialogEl.open) dialogEl.close();
    currentSheet = null;
    sheetTrigger = null;
    clearToast();
    filters = {};
    justPosted = false;
    internalStack.length = 0;
    clearBrandUiState();
    clearInfluencerUiState();
    clearSocialUiState();
    hideNotice();
    scrollByTabRoot.clear();
    scrollByIdx.clear();
    silentStore(ensureLockedAccount);
    navigate(defaultPath, null, { replace: true, force: true, focusHeading });
    scrollByChat.clear();
  };

  let restarting = false;
  const performRestart = async () => {
    if (restarting) return;
    restarting = true;
    try {
      const filesCleared = await store.restart();
      resetToStart({ focusHeading: true });
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'briefina:restarted' }, location.origin);
      }
      showToast(t(filesCleared ? 'demo.restarted' : 'chat.restartFailed'));
    } finally {
      restarting = false;
    }
  };

  dialogEl.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeSheet();
  });

  dialogEl.addEventListener('click', (e) => {
    if (e.target === dialogEl) closeSheet();
  });

  // A redraw can put another control under the finger: the second half of a double tap, on the same
  // control or the same spot, does nothing. A tap anywhere else works at once, and so does the keyboard.
  let lastTap = null;
  let heldTap = null;
  let tapsHeldUntil = 0;
  let leftByToast = null;
  const holdTaps = () => {
    const now = performance.now();
    heldTap = lastTap && now - lastTap.at < 1000 ? lastTap : null;
    tapsHeldUntil = now + 400;
  };
  const onHeldClick = (e) => {
    if (!e.detail || !shell.contains(e.target)) return;
    const control = e.target.closest('button, a, input, label');
    const again = heldTap && e.timeStamp < tapsHeldUntil
      && ((control && control === heldTap.control) || Math.hypot(e.clientX - heldTap.x, e.clientY - heldTap.y) <= 30);
    const missedUndo = leftByToast && e.timeStamp < leftByToast.until
      && !toastHost.contains(e.target) && inside(leftByToast.box, e.clientX, e.clientY);
    if (again || missedUndo) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    lastTap = { x: e.clientX, y: e.clientY, control, at: performance.now() };
  };
  document.addEventListener('click', onHeldClick, true);

  // iPhone Safari lays the keyboard over the page: an open sheet sits in the part that stays visible.
  // Compared with clientHeight: innerHeight loses what Safari scrolled the page up for the keyboard.
  const viewport = window.visualViewport;
  const syncVisibleArea = () => {
    noticeHost.style.setProperty('--notice-top', `${viewport?.offsetTop ?? 0}px`);
    const overlay = viewport && Math.abs(viewport.scale - 1) < 0.01
      && viewport.height < document.documentElement.clientHeight - 1;
    if (overlay && currentScreen?.chat) {
      shell.style.setProperty('--chat-top', `${viewport.offsetTop}px`);
      shell.style.setProperty('--chat-height', `${Math.max(1, viewport.height)}px`);
      shell.classList.add('app-shell--chat-viewport');
    } else {
      shell.classList.remove('app-shell--chat-viewport');
      shell.style.removeProperty('--chat-top');
      shell.style.removeProperty('--chat-height');
    }
    const covered = viewport && dialogEl.open && Math.abs(viewport.scale - 1) < 0.01
      && viewport.height < document.documentElement.clientHeight - 1;
    if (!covered) {
      dialogEl.style.removeProperty('--visible-top');
      dialogEl.style.removeProperty('--visible-height');
      return;
    }
    const height = `${viewport.height}px`;
    const resized = dialogEl.style.getPropertyValue('--visible-height') !== height;
    dialogEl.style.setProperty('--visible-top', `${viewport.offsetTop}px`);
    dialogEl.style.setProperty('--visible-height', height);
    // Only when the keyboard changes the size, so that a finger scroll is not pulled back.
    if (resized) dialogEl.querySelector('.field__err:not(:empty)')?.scrollIntoView({ block: 'nearest' });
  };
  viewport?.addEventListener('resize', syncVisibleArea);
  viewport?.addEventListener('scroll', syncVisibleArea);
  window.addEventListener('resize', syncVisibleArea);
  window.addEventListener('pageshow', syncVisibleArea);
  document.addEventListener('visibilitychange', syncVisibleArea);
  dialogEl.addEventListener('close', syncVisibleArea);

  // A tap on an empty spot puts the keyboard away. Pointer events, because iPhone Safari
  // sends no click from elements that are not clickable.
  let tapStart = null;
  const onTouchPointer = (e) => {
    if (e.pointerType !== 'touch') return;
    if (e.type === 'pointerdown') {
      tapStart = e.isPrimary ? { x: e.clientX, y: e.clientY } : null; // a second finger is no tap
      return;
    }
    const start = tapStart;
    tapStart = null;
    if (e.type !== 'pointerup' || !start) return;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) return;
    // The backdrop closes the sheet by its own click.
    if (e.target === dialogEl || e.target.closest('a, button, input, textarea, select, label, summary')) return;
    const focused = document.activeElement;
    if (focused?.matches('textarea, input:not([type="checkbox"])')) focused.blur();
  };
  const tapEvents = ['pointerdown', 'pointerup', 'pointercancel'];
  for (const type of tapEvents) document.addEventListener(type, onTouchPointer);

  const ctx = {
    lockedRole,
    navigate,
    goBack,
    returnAfterSave,
    openSheet,
    replaceSheet,
    closeSheet,
    openChatPhoto(id) {
      holdTaps(); // the second half of a double tap can land beside the photo
      if (!isLocked && !history.state?.briefinaPhoto) {
        saveCurrentScroll();
        pushEntry(location.hash, false, id);
      }
      currentScreen?.syncPhoto?.(id);
    },
    closeChatPhoto() {
      holdTaps();
      currentScreen?.syncPhoto?.(null);
      if (!isLocked && history.state?.briefinaPhoto) history.back();
    },
    closeSheetAndGo,
    finishApply,
    performRestart,
    showToast,
    holdTaps,
    silentStore,
    quietly,
    writeDraft(name, obj) {
      silentStore(() => store.setDraft(name, obj));
    },
    clearDraftSilent(name) {
      silentStore(() => store.clearDraft(name));
    },
    changeLang(code) {
      if (code !== store.getSettings().lang) holdTaps();
      store.setLang(code);
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'briefina:lang', lang: code }, location.origin);
      }
    },
    enterRole,
    activeRole() {
      return activeRoleForPath(currentPath || '');
    },
    getFilters() {
      return filters;
    },
    setFilters(next) {
      holdTaps();
      filters = { ...next };
      scrollByTabRoot.delete('/influencer/find');
      if (!isLocked) scrollByIdx.set(histIdx, 0);
      if (currentPath === '/influencer/find') {
        renderScreen(currentPath, currentQuery, { staticRender: true, scrollMode: 'top', focusHeading: false });
      }
    },
    currentRouteAnnId() {
      const m = /^\/influencer\/a\/([^/]+)$/.exec(currentPath || '');
      return m ? safeDecode(m[1]) : null;
    },
    markJustPosted() {
      homeFromTop();
      justPosted = true;
    },
    clearJustPosted() {
      justPosted = false;
    },
    rerenderCurrent() {
      holdTaps();
      renderScreen(currentPath, currentQuery, { staticRender: true, scrollMode: 'keep', focusHeading: false });
    },
  };

  const activeRoleForPath = (path) => {
    if (lockedRole) return lockedRole;
    if (path.startsWith('/brand')) return 'brand';
    if (path.startsWith('/influencer')) return 'influencer';
    return null;
  };

  const accountKey = () => {
    const role = activeRoleForPath(currentPath || '');
    if (role === 'brand') return store.getBrand()?.id ?? null;
    if (role === 'influencer') return store.getInfluencer()?.id ?? null;
    return null;
  };

  // Entering a role always opens the own account, wherever a demo shortcut led before.
  function enterRole(role) {
    if (role === 'brand') {
      silentStore(() => store.returnToOwnBrand());
      if (!store.getBrand() || store.isUntouched('brand')) navigate('/brand/join');
      else if (!store.hasMembership()) navigate('/brand/join/plan');
      else navigate('/brand/home');
    } else {
      silentStore(() => store.returnToOwnInfluencer());
      if (!store.getInfluencer() || store.isUntouched('influencer')) navigate('/influencer/join');
      else navigate('/influencer/home');
    }
  }

  const switchRole = (targetRole) => {
    if (lockedRole || activeRoleForPath(currentPath || '') === targetRole) return;
    clearToast();
    enterRole(targetRole);
  };

  const renderAccountStrip = () => {
    const role = activeRoleForPath(currentPath || '');
    const isBrand = role === 'brand';
    const shown = isBrand ? store.getBrand() : store.getInfluencer();
    const own = isBrand ? store.getOwnBrand() : store.getOwnInfluencer();
    accountStripEl.hidden = !(role && currentScreen?.showDemoBar && shown && own && shown.id !== own.id);
    if (accountStripEl.hidden) {
      accountStripEl.replaceChildren();
      return;
    }
    accountStripEl.replaceChildren(
      el('p', { class: 'account-strip__text', text: t('demo.lookingAs', { name: shown.name }) }),
      el('button', {
        type: 'button',
        class: 'account-strip__btn',
        onClick: () => {
          holdTaps();
          if (isBrand) store.returnToOwnBrand();
          else store.returnToOwnInfluencer();
          scrollEl.querySelector('h1')?.focus({ preventScroll: true });
        },
      }, el('span', { class: 'account-strip__label', text: t('demo.backToOwn', { own: own.name }) })),
    );
  };

  const renderDemoBar = () => {
    if (!currentScreen?.showDemoBar) {
      demoBarEl.hidden = true;
      setThemeColor('#FFFFFF');
      return;
    }
    demoBarEl.hidden = false;
    setThemeColor('#12382B');

    const role = activeRoleForPath(currentPath || '');
    const langCode = store.getSettings().lang.toUpperCase();
    // The buttons open the own account, so their counts belong to it.
    const badge = (key, count, messageCount) => (count + messageCount > 0 ? el('span', {
      class: 'demo-badge',
      text: count + messageCount > 99 ? '99+' : String(count + messageCount),
      'aria-label': [count && tn(key, count), messageCount && tn('chat.unread', messageCount)].filter(Boolean).join(', '),
    }) : null);
    const ownBrand = store.getOwnBrand()?.id;
    const ownInfluencer = store.getOwnInfluencer()?.id;

    let leftNode;
    if (lockedRole) {
      leftNode = el('span', {
        class: 'demo-bar__title',
        text: lockedRole === 'brand' ? t('demo.brand') : t('demo.influencer'),
      });
    } else {
      leftNode = el('div', { class: 'demo-seg', role: 'group', 'aria-label': t('demo.viewAs') }, [
        el('button', {
          type: 'button',
          class: 'demo-seg__btn',
          'aria-pressed': String(role === 'brand'),
          onClick: () => switchRole('brand'),
        }, [
          el('span', { text: t('demo.brand') }),
          role !== 'brand' ? badge('hint.newApp', store.unseenForBrand(ownBrand), store.unseenMessages('brand', ownBrand)) : null,
        ]),
        el('button', {
          type: 'button',
          class: 'demo-seg__btn',
          'aria-pressed': String(role === 'influencer'),
          onClick: () => switchRole('influencer'),
        }, [
          el('span', { text: t('demo.influencer') }),
          role !== 'influencer'
            ? badge('hint.newAnswer', store.unseenForInfluencer(ownInfluencer), store.unseenMessages('influencer', ownInfluencer))
            : null,
        ]),
      ]);
    }

    const menuBtn = el('button', {
      id: 'demo-menu-btn',
      type: 'button',
      class: 'demo-menu-btn',
      'aria-label': `${t('demo.menu')} (${langCode})`,
      onClick: () => openSheet('menu'),
    }, [
      el('span', { text: langCode, translate: 'no' }),
      icon('menu', 18),
    ]);

    demoBarEl.replaceChildren(el('div', { class: 'demo-bar__inner' }, [leftNode, menuBtn]));
  };

  const renderTabBar = () => {
    const mode = currentScreen?.tabs;
    if (!mode) {
      tabBarSlot.replaceChildren();
      return;
    }

    const unseenB = store.unseenForBrand();
    const unseenI = store.unseenForInfluencer();
    const unread = store.unseenMessages(mode);
    const messages = { key: 'messages', path: `/${mode}/messages`, label: t('tab.messages'),
      iconName: 'messages', badge: unread, badgeLabel: tn('chat.unread', unread) };
    const items = mode === 'brand'
      ? [
        { key: 'announcements', path: '/brand/mine', label: t('tab.announcements'), iconName: 'announcements', badge: unseenB, badgeLabel: tn('hint.newApp', unseenB) },
        messages,
        { key: 'profile', path: '/brand/account', label: t('tab.profile'), iconName: 'user', badge: 0, badgeLabel: null },
      ]
      : [
        { key: 'announcements', path: '/influencer/find', label: t('tab.announcements'), iconName: 'announcements', badge: unseenI, badgeLabel: tn('hint.newAnswer', unseenI) },
        messages,
        { key: 'profile', path: '/influencer/profile', label: t('tab.profile'), iconName: 'user', badge: 0, badgeLabel: null },
      ];
    items.unshift({ key: 'home', path: `/${mode}/home`, label: t('tab.home'), iconName: 'home', badge: 0, badgeLabel: null });

    const nav = el('nav', { class: 'tab-bar', 'aria-label': APP_NAME }, items.map(item => {
      const isCurrent = currentScreen.activeTab === item.key;
      return el('a', {
        class: 'tab',
        href: `#${item.path}`,
        'aria-current': isCurrent ? 'page' : null,
        onClick: (e) => {
          e.preventDefault();
          navigate(item.path);
        },
      }, [
        el('span', { class: 'tab__bar', 'aria-hidden': 'true' }),
        el('span', { class: 'tab__icon' }, [
          icon(item.iconName, 20),
          item.badge > 0
            ? el('span', { class: 'tab__badge', text: item.badge > 99 ? '99+' : String(item.badge), 'aria-label': item.badgeLabel })
            : null,
        ]),
        el('span', { class: 'tab__label', text: item.label }),
      ]);
    }));

    tabBarSlot.replaceChildren(nav);
  };

  const renderBars = () => {
    renderDemoBar();
    renderAccountStrip();
    renderTabBar();
  };

  const applyGuards = (path) => {
    ensureLockedAccount();
    const chat = CHAT_PATH.exec(path);
    if (chat && lockedRole && chat[1] !== lockedRole) return `/${lockedRole}/messages`;
    if (chat && !store.hasChat(chat[1], safeDecode(chat[2] || ''))) return `/${chat[1]}/messages`;
    if (lockedRole && !path.startsWith(`/${lockedRole}`)) return `/${lockedRole}/home`;
    if (safeDecode(path) === null) return null; // shown as "not found"

    // Whoever has an account gets no empty form again: it would only make a second one.
    const isFormFree = (role) => !isLocked && store.isUntouched(role);
    if (path === '/brand/join' && store.getOwnBrand()?.plan && !isFormFree('brand')) return '/brand/account';
    if (path === '/brand/join/plan' && store.hasMembership()) return '/brand/account';
    if (JOIN_INFLUENCER.test(path) && store.getOwnInfluencer() && !isFormFree('influencer')) return '/influencer/home';

    if (path === '/brand/join/plan') {
      if (!store.getBrand()) return '/brand/join';
    } else if (path.startsWith('/brand/') && path !== '/brand/join') {
      if (!store.getBrand()) return '/brand/join';
      if (!store.hasMembership()) return '/brand/join/plan';
    }

    if (path === '/brand/account/edit' && store.getBrand()?.id !== store.getOwnBrand()?.id) return '/brand/account';
    if (path === '/influencer/profile/edit' && store.getInfluencer()?.id !== store.getOwnInfluencer()?.id) {
      return '/influencer/profile';
    }

    if (path === '/brand/new/1' || path === '/brand/new/2' || path === '/brand/new/3') {
      const draft = store.getDraft(postDraftKey());
      if (justPosted && !draft) {
        justPosted = false;
        return '/brand/mine';
      }
      if (path === '/brand/new/2' && !isPostStep1Valid(draft)) return '/brand/new/1';
      if (path === '/brand/new/3') {
        if (!isPostStep1Valid(draft)) return '/brand/new/1';
        if (!isPostStep2Valid(draft)) return '/brand/new/2';
      }
    }

    if (path === '/influencer/join/2') {
      if (!isInfJoinStep1Valid(store.getDraft('infJoin'))) return '/influencer/join';
    } else if (path.startsWith('/influencer/') && path !== '/influencer/join') {
      if (!store.getInfluencer()) return '/influencer/join';
    }

    let m = /^\/brand\/(?:a|posted)\/([^/]+)$/.exec(path);
    if (m && store.announcement(safeDecode(m[1]))?.own === false) return '/brand/mine';

    m = /^\/brand\/ann\/([^/]+)$/.exec(path);
    if (m && store.announcement(safeDecode(m[1]))?.own) return `/brand/a/${m[1]}`;

    m = /^\/brand\/a\/([^/]+)\/p\/([^/]+)$/.exec(path);
    if (m) {
      const annId = safeDecode(m[1]);
      if (!store.announcement(annId)?.own) return '/brand/mine';
      if (!store.applicationsFor(annId).some(app => app.id === safeDecode(m[2]))) return `/brand/a/${m[1]}`;
    }

    m = /^\/(brand|influencer)\/(brand|influencer)\/([^/]+)$/.exec(path);
    if (m && !(m[2] === 'brand' ? store.brandById : store.influencerById)(safeDecode(m[3]))) return `/${m[1]}/home`;

    // Deleted, here or on the other phone: on to the screen it was opened from.
    m = /^\/(brand|influencer)\/post\/([^/]+)$/.exec(path);
    if (m && !store.post(safeDecode(m[2]))) {
      const wasOwn = currentScreen?.activeTab === 'profile';
      const usual = wasOwn ? OWN_PAGE[m[1]] : `/${m[1]}/home`;
      const before = parseHash(previousHash(), usual).path;
      return before === path ? usual : before;
    }

    m = /^\/(brand|influencer)\/share$/.exec(path);
    if (m && !store.isOwnAccount(m[1])) return OWN_PAGE[m[1]];

    m = /^\/influencer\/sent\/([^/]+)$/.exec(path);
    if (m) {
      const annId = safeDecode(m[1]);
      const hasApplied = store.myApplications().some(app => app.announcement.id === annId);
      if (store.announcement(annId) && !hasApplied) return `/influencer/a/${m[1]}`;
    }

    return null;
  };

  const matchScreen = (path, query, isFreshVisit) => {
    if (safeDecode(path) === null) return renderNotFound(ctx);
    if (path === '/') return renderWelcome(ctx);
    let m = /^\/(brand|influencer)\/(home|search|share)$/.exec(path);
    if (m) return { home: renderHome, search: renderSearch, share: renderShare }[m[2]](ctx, m[1]);
    m = /^\/(brand|influencer)\/(brand|influencer)\/([^/]+)$/.exec(path);
    if (m) return renderPerson(ctx, m[1], m[2], decodeURIComponent(m[3])) || renderNotFound(ctx);
    m = /^\/(brand|influencer)\/post\/([^/]+)$/.exec(path);
    if (m) return renderPost(ctx, m[1], decodeURIComponent(m[2])) || renderNotFound(ctx);
    if (path === '/influencer/notifications') return renderNotices(ctx);

    if (path === '/brand/messages') return renderMessages(ctx, 'brand');
    if (path === '/influencer/messages') return renderMessages(ctx, 'influencer');
    if (path === '/brand/join') return renderBrandJoin(ctx, { edit: false });
    if (path === '/brand/account/edit') return renderBrandJoin(ctx, { edit: true });
    if (path === '/brand/join/plan' || path === '/brand/account/plan') return renderBrandPlan(ctx, { isFreshVisit });
    if (path === '/brand/mine') return renderBrandMine(ctx);
    if (path === '/brand/new/1') return renderPostStep(ctx, 1);
    if (path === '/brand/new/2') return renderPostStep(ctx, 2);
    if (path === '/brand/new/3') return renderPostStep(ctx, 3);
    if (path === '/brand/account') return renderBrandAccount(ctx);

    m = /^\/brand\/ann\/([^/]+)$/.exec(path);
    if (m) return renderAnnouncement(ctx, decodeURIComponent(m[1]), 'brand') || renderNotFound(ctx);

    m = /^\/brand\/posted\/([^/]+)$/.exec(path);
    if (m) return renderBrandPosted(ctx, decodeURIComponent(m[1])) || renderNotFound(ctx);

    m = /^\/brand\/a\/([^/]+)\/p\/([^/]+)$/.exec(path);
    if (m) {
      return renderBrandApplicant(ctx, decodeURIComponent(m[1]), decodeURIComponent(m[2]), { isFreshVisit })
        || renderNotFound(ctx);
    }

    m = /^\/brand\/a\/([^/]+)$/.exec(path);
    if (m) return renderBrandDetail(ctx, decodeURIComponent(m[1]), { isFreshVisit }) || renderNotFound(ctx);

    if (path === '/influencer/join') return renderInfJoinStep1(ctx);
    if (path === '/influencer/join/2') return renderInfJoinStep2(ctx);
    if (path === '/influencer/find') return renderInfFind(ctx);
    if (path === '/influencer/applications') return renderInfApplications(ctx, { isFreshVisit });
    if (path === '/influencer/profile') return renderInfProfile(ctx);
    if (path === '/influencer/profile/edit') return renderInfProfileEdit(ctx, query.get('return'));

    m = /^\/influencer\/a\/([^/]+)$/.exec(path);
    if (m) return renderAnnouncement(ctx, decodeURIComponent(m[1]), 'influencer') || renderNotFound(ctx);

    m = /^\/influencer\/sent\/([^/]+)$/.exec(path);
    if (m) return renderInfSent(ctx, decodeURIComponent(m[1])) || renderNotFound(ctx);

    return renderNotFound(ctx);
  };

  const renderScreen = (path, query, {
    staticRender = false,
    scrollMode = 'top',
    restoreScroll = 0,
    focusHeading = true,
    isFreshVisit = false,
  } = {}) => {
    const match = CHAT_PATH.exec(path);
    const chat = match && store.getChat(match[1], safeDecode(match[2] || ''));
    const chatKey = chat ? `${path}:${accountKey()}` : null;
    const lang = store.getSettings().lang;
    document.documentElement.lang = lang;
    if (chatKey && currentScreen?.chat === chatKey) {
      currentScreen.refresh(chat);
      document.title = `${chat.person.name} | ${APP_NAME}`;
      return;
    }
    if (currentScreen?.chat) scrollByChat.set(currentScreen.chat, currentScreen.dispose());

    const prevScroll = scrollEl.scrollTop;
    const savedScrollers = new Map();
    let activeFocusId = null;

    if (staticRender) {
      for (const scroller of scrollEl.querySelectorAll('.chip-scroller[data-scroller-key]')) {
        savedScrollers.set(scroller.dataset.scrollerKey, scroller.scrollLeft);
      }
      if (!focusHeading && document.activeElement instanceof HTMLElement
        && scrollEl.contains(document.activeElement) && document.activeElement.id) {
        activeFocusId = document.activeElement.id;
      }
    }

    const screen = chat
      ? { ...renderChat(ctx, match[1], chat, scrollByChat.get(chatKey), () => dialogEl.open), chat: chatKey }
      : matchScreen(path, query, isFreshVisit);
    currentScreen = screen;
    renderedAccount = accountKey();

    const flatTitle = flatText(screen.title);
    document.title = screen.title === APP_NAME
      ? `${APP_NAME} | ${flatText(t('welcome.title'))}`
      : `${flatTitle} | ${APP_NAME}`;
    const descMeta = document.getElementById('meta-description');
    if (descMeta) descMeta.setAttribute('content', flatText(t('welcome.title')));

    const wrapper = el('div', {
      class: `screen ${staticRender || chat ? 'screen--static' : ''}`.trim(),
    }, screen.content);
    shell.classList.toggle('app-shell--chat', Boolean(chat));
    scrollEl.replaceChildren(wrapper);
    dockSlot.replaceChildren(screen.dock || '');

    renderBars();
    syncVisibleArea();
    if (chat) {
      screen.refresh(chat);
      screen.mounted();
    }

    if (scrollMode === 'keep') {
      scrollEl.scrollTop = prevScroll;
    } else if (scrollMode === 'restore') {
      scrollEl.scrollTop = restoreScroll ?? 0;
    } else {
      scrollEl.scrollTop = 0;
    }

    queuePlaceToast();

    // Restore horizontal chip scroller positions and ensure selected chip is visible
    for (const scroller of scrollEl.querySelectorAll('.chip-scroller')) {
      const key = scroller.dataset.scrollerKey;
      if (key && savedScrollers.has(key)) {
        scroller.scrollLeft = savedScrollers.get(key);
      }
      const activeChip = scroller.querySelector('[aria-pressed="true"]');
      if (activeChip) {
        const sRect = scroller.getBoundingClientRect();
        const cRect = activeChip.getBoundingClientRect();
        const pad = 16;
        if (sRect.width > 0) {
          if (cRect.left < sRect.left + pad) {
            scroller.scrollLeft -= (sRect.left + pad - cRect.left);
          } else if (cRect.right > sRect.right - pad) {
            scroller.scrollLeft += (cRect.right - (sRect.right - pad));
          }
        }
      }
    }

    if (focusHeading && !query.get('sheet')) {
      const h1 = scrollEl.querySelector('h1');
      if (h1) h1.focus({ preventScroll: true });
    } else if (activeFocusId && !query.get('sheet')) {
      const target = document.getElementById(activeFocusId);
      if (target) target.focus({ preventScroll: true });
    }
  };

  // The button that opened the sheet may have been drawn again, or be gone.
  const restoreSheetFocus = () => {
    if (!sheetTrigger) return;
    const target = document.contains(sheetTrigger) ? sheetTrigger : document.getElementById(sheetTrigger.id);
    sheetTrigger = null;
    target?.focus({ preventScroll: true });
    if (!target || document.activeElement !== target) {
      scrollEl.querySelector('h1')?.focus({ preventScroll: true });
    }
  };

  const syncSheet = (query) => {
    const sheetName = query.get('sheet');
    const prevSheet = currentSheet;
    if (!sheetName) {
      if (dialogEl.open) dialogEl.close();
      currentSheet = null;
      restoreSheetFocus();
      return;
    }

    const ok = renderSheetContent(dialogEl, sheetName, query, ctx);
    if (!ok) {
      if (dialogEl.open) dialogEl.close();
      currentSheet = null;
      const clean = new URLSearchParams(query);
      clean.delete('sheet');
      clean.delete('id');
      replaceEntry(buildHash(currentPath, clean), false);
      currentQuery = clean;
      ctx.rerenderCurrent(); // the screen below is out of date: now it shows why
      restoreSheetFocus();
      return;
    }

    currentSheet = sheetName;
    if (!dialogEl.open) {
      dialogEl.showModal();
      syncVisibleArea();
    } else if (prevSheet !== sheetName) {
      dialogEl.querySelector('.sheet__title')?.focus({ preventScroll: true });
    }
  };

  const handleRoute = ({
    direction = 'forward', restoreScroll = undefined, force = false, focusHeading = true, restorePhoto = true,
  } = {}) => {
    const { path, query } = parseHash(location.hash, defaultPath);
    const redirect = applyGuards(path);
    if (redirect) {
      const target = buildHash(redirect, null);
      const isJoin = path === '/brand/join' || JOIN_INFLUENCER.test(path);
      const isHere = isJoin && redirect === currentPath;
      replaceEntry(target, false);
      // Going back to a screen that now leads to the one before it: skip it instead of listing that one twice.
      // The same for a finished sign-up form that leads to where the visitor just was.
      if (direction === 'back' && (previousHash() === target || isHere)) {
        goBack(redirect);
        return;
      }
      handleRoute({ direction: 'replace', force, focusHeading });
      return;
    }

    if (currentPath !== null) holdTaps();
    const pathChanged = force || path !== currentPath;
    if (pathChanged) {
      if (keepToastOnNextNav) {
        keepToastOnNextNav = false;
      } else if (currentPath !== null) {
        clearToast();
      }
    } else if (keepToastOnNextNav && !query.get('sheet')) {
      keepToastOnNextNav = false;
    }

    const prevPath = currentPath;
    currentPath = path;
    currentQuery = query;

    if (pathChanged) {
      let scrollMode = 'top';
      let targetScroll = 0;

      if (direction === 'back') {
        scrollMode = 'restore';
        targetScroll = restoreScroll ?? (TAB_ROOTS.has(path) ? scrollByTabRoot.get(path) : 0) ?? 0;
      } else if (TAB_ROOTS.has(path) && scrollByTabRoot.has(path)) {
        scrollMode = 'restore';
        targetScroll = scrollByTabRoot.get(path);
      }

      renderScreen(path, query, {
        staticRender: prevPath === null,
        scrollMode,
        restoreScroll: targetScroll,
        focusHeading: focusHeading && prevPath !== null,
        isFreshVisit: true,
      });
    }

    syncSheet(query);
    if (!isLocked) currentScreen?.syncPhoto?.(restorePhoto ? history.state?.briefinaPhoto : null);
    currentScreen?.markRead?.();
    if (!isLocked) silentStore(() => store.setRole(activeRoleForPath(path)));
    checkNotice();
  };

  function onStoreChange(external) {
    if (suppressStoreEvents > 0) {
      if (external) missedExternalChange = true;
      return;
    }

    const newLang = store.getSettings().lang;
    const langChanged = newLang !== lastLang;
    lastLang = newLang;

    // Another window restarted the demo
    if ((lockedRole === 'brand' && !store.getBrand()) || (lockedRole === 'influencer' && !store.getInfluencer())) {
      resetToStart({ focusHeading: false });
      return;
    }

    const accountChanged = accountKey() !== renderedAccount;
    if (accountChanged) clearToast();

    const redirect = applyGuards(currentPath);
    if (redirect) {
      returnTo(redirect);
      return;
    }

    if (currentScreen?.chat && !accountChanged) {
      renderScreen(currentPath, currentQuery, { staticRender: true, focusHeading: false });
      if (langChanged && currentSheet) syncSheet(currentQuery);
      return;
    }

    if (langChanged || accountChanged) {
      const active = document.activeElement;
      const focusId = active && active.id ? active.id : null;
      const selStart = active && 'selectionStart' in active ? active.selectionStart : null;
      const selEnd = active && 'selectionEnd' in active ? active.selectionEnd : null;

      renderScreen(currentPath, currentQuery, {
        staticRender: true,
        scrollMode: accountChanged ? 'top' : 'keep',
        focusHeading: false,
      });
      if (currentSheet) syncSheet(currentQuery);

      if (focusId) {
        const restored = document.getElementById(focusId);
        if (restored) {
          restored.focus({ preventScroll: true });
          if (selStart != null && 'setSelectionRange' in restored) {
            try { restored.setSelectionRange(selStart, selEnd ?? selStart); } catch { /* Not selectable */ }
          }
        }
      }
      return;
    }

    // Somebody types on the other phone: a feed that would look the same stays, and its video plays on.
    const isSame = currentScreen?.isFeed
      && matchScreen(currentPath, currentQuery, false).content.outerHTML === currentScreen.content.outerHTML;
    if (currentScreen?.isForm || isSame) {
      renderBars();
    } else {
      renderScreen(currentPath, currentQuery, {
        staticRender: true,
        scrollMode: 'keep',
        focusHeading: false,
      });
    }
  }

  const onMessage = (event) => {
    if (event.origin !== location.origin || event.source !== window.parent) return;
    if (event.data?.type === 'briefina:lang') {
      store.setLang(event.data.lang);
    } else if (event.data?.type === 'briefina:restarted') {
      // The message can arrive before the storage event; without storage the record lives only here.
      if (store.isPersistent()) {
        silentStore(store.sync);
        resetToStart({ focusHeading: false });
      } else {
        store.restart().then(() => resetToStart({ focusHeading: false }));
      }
    }
  };

  const onPopState = () => {
    if (isLocked) {
      handleRoute({ direction: 'forward' });
      return;
    }
    const prevIdx = histIdx;
    saveCurrentScroll();

    if (typeof history.state?.briefinaIdx === 'number') {
      const nextIdx = history.state.briefinaIdx;
      const direction = nextIdx < prevIdx ? 'back' : nextIdx > prevIdx ? 'forward' : 'replace';
      histIdx = nextIdx;
      handleRoute({
        direction,
        restoreScroll: direction === 'back' ? scrollByIdx.get(histIdx) : undefined,
      });
    } else {
      histIdx = prevIdx + 1;
      const parsed = parseHash(location.hash, defaultPath);
      const prev = buildHash(currentPath, currentQuery);
      history.replaceState(makeHistoryState(histIdx, parsed.query.get('sheet'), prev), '', location.href);
      handleRoute({ direction: 'forward' });
    }
  };

  const onHashChange = () => {
    if (!isLocked && history.state?.briefinaIdx === histIdx) return; // popstate handled this entry
    const parsed = parseHash(location.hash, defaultPath);
    if (parsed.path === currentPath && parsed.query.toString() === currentQuery.toString()) return;
    if (isLocked) {
      handleRoute({ direction: 'forward' });
    } else {
      onPopState();
    }
  };

  window.addEventListener('popstate', onPopState);
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('message', onMessage);
  const unsub = store.subscribe(onStoreChange);
  // Marking it as shown is a write of its own: another window finishes saving first, or its last change is lost.
  let noticeCheck = null;
  const unsubNotice = store.subscribe(() => {
    clearTimeout(noticeCheck);
    noticeCheck = setTimeout(checkNotice, 200);
  });
  const unsubSaveFailed = store.onSaveFailed(() => showToast(t('err.notSaved')));

  // Whoever has an account starts on Home, on the side used last; the welcome screen is for everybody else.
  const startRole = isLocked ? null : store.startRole();
  if (startRole && parseHash(location.hash, defaultPath).path === '/') {
    silentStore(startRole === 'brand' ? store.returnToOwnBrand : store.returnToOwnInfluencer);
    replaceEntry(buildHash(`/${startRole}/home`), false);
  }
  handleRoute({ direction: 'replace', restorePhoto: false });
  if (!isLocked && history.state?.briefinaPhoto) history.back();

  return () => {
    currentScreen?.dispose?.();
    clearToast();
    window.removeEventListener('resize', queuePlaceToast);
    window.removeEventListener('popstate', onPopState);
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('message', onMessage);
    viewport?.removeEventListener('resize', syncVisibleArea);
    viewport?.removeEventListener('scroll', syncVisibleArea);
    window.removeEventListener('resize', syncVisibleArea);
    window.removeEventListener('pageshow', syncVisibleArea);
    document.removeEventListener('visibilitychange', syncVisibleArea);
    document.removeEventListener('click', onHeldClick, true);
    document.removeEventListener('pointermove', onMouseMove, true);
    document.removeEventListener('pointerdown', onMouseMove, true);
    for (const type of tapEvents) document.removeEventListener(type, onTouchPointer);
    unsub();
    unsubNotice();
    clearTimeout(noticeCheck);
    hideNotice();
    unsubSaveFailed();
  };
}

// Entry point: direct view inside iframe or responsive stage on top-level window
if (viewParam === 'app' || viewParam === 'brand' || viewParam === 'influencer') {
  const locked = viewParam === 'app' ? null : viewParam;
  mountPhoneApp(root, locked);
} else {
  let activeMode = null;
  let cleanup = null;

  const isTouchPhone = () => {
    // Device size, not window size: the keyboard of a tablet makes its window short.
    if (Math.min(screen.width, screen.height) >= 600) return false;
    return window.matchMedia('(pointer: coarse)').matches
      || (navigator.maxTouchPoints > 0 && !window.matchMedia('(pointer: fine)').matches);
  };

  // Two phones meet only in localStorage. Private modes can refuse access or only writing.
  const canShareStorage = () => {
    const key = 'briefina-demo-check';
    try {
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  };
  const phonesCanMeet = canShareStorage();

  const detectMode = () => {
    if (window.innerWidth < 600 || isTouchPhone()) return 'mobile';
    if (window.innerWidth < 1240 || !phonesCanMeet) return 'single';
    return 'dual';
  };

  const syncMode = () => {
    const next = detectMode();
    if (next === activeMode) return;
    activeMode = next;
    cleanup?.();
    if (next === 'mobile') {
      cleanup = mountPhoneApp(root, null);
    } else {
      cleanup = mountStage(root, next, location.hash);
    }
  };

  window.addEventListener('resize', syncMode);
  syncMode();
}
