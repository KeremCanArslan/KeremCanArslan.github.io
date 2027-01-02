const MARK = '__pencereGeri';
const DISMISS_GUARD_MS = 400;
const OPEN_GUARD_MS = 300;
const GUARD_PX = 24;
const CLOSE_FALLBACK_MS = 260;
const SWIPE_DISTANCE_PX = 80;
const SWIPE_VELOCITY_PX_MS = 0.5;

// Open dialogs, topmost last: { dialog, opener, depth } (depth: its level in the browser history).
const openStack = [];
const closingTimers = new Map();
const warned = new Set();

let scrollLock = null;
let installed = false;

function warnOnce(key, ...message) {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn('[pencere]', ...message);
}

const isEditable = (el) => {
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable) return true;
  return el.matches(
    'textarea, input:not([type]), input[type="text"], input[type="search"], ' +
    'input[type="email"], input[type="url"], input[type="tel"], ' +
    'input[type="password"], input[type="number"]',
  );
};

const isVisibleFocusable = (el) => {
  if (!(el instanceof HTMLElement) || !el.isConnected) return false;
  if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return false;
  return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
};

const hasAccessibleName = (dialog) => {
  if (dialog.getAttribute('aria-label')?.trim()) return true;
  const ids = dialog.getAttribute('aria-labelledby')?.trim();
  if (!ids) return false;
  return ids.split(/\s+/).some((id) => document.getElementById(id)?.textContent?.trim());
};

const resolveDialog = (target) => {
  let el = target;
  if (typeof target === 'string') {
    try {
      el = document.querySelector(target);
    } catch {
      return null;
    }
  }
  return el instanceof HTMLDialogElement ? el : null;
};

const isOutsideTarget = (dialog, event) => {
  const target = event.target;
  if (target === dialog) {
    if (dialog.classList.contains('p-full')) return true;
    const r = dialog.getBoundingClientRect();
    return (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    );
  }
  if (dialog.classList.contains('p-full') && target instanceof Element) {
    // In p-full, empty black canvas areas outside media, text, and controls count as outside.
    return target.matches('.p-body, .p-header, .p-stage, figure');
  }
  return false;
};

const eventPoint = (event) => {
  const { clientX: x, clientY: y } = event.changedTouches?.[0] ?? event;
  // Keyboard and scripted clicks are no press on a place (WebKit still gives them the middle of the button).
  return event.type === 'click' && !event.detail ? null : { x, y };
};

// One history entry per open dialog lets Back close it.
// history.state[MARK] = { depth, base }. `base` (the address below) exists only on entries this part added.
// For the site it and the entry below are one: the page stays where it is, what the site wrote on one is carried over.

const nativeHistory = {};
const nativeScroll = typeof History === 'undefined' ? null : Object.getOwnPropertyDescriptor(History.prototype, 'scrollRestoration');
const keepScroll = (mode) => nativeScroll.set.call(history, mode);
const lowered = new Set(); // navigation indexes of entries below ours, set to 'manual' for the way back
let siteScroll = 'auto'; // the site's own scrollRestoration
let lowState = null; // the site's data on the entry below, as it was when ours was added
let hiddenHash = null;
let hops = 0;
let current = null;

function readHistory(state = history.state) {
  return {
    state,
    address: location.href,
    index: window.navigation?.currentEntry?.index ?? -1,
    depth: state?.[MARK]?.depth ?? 0,
    base: state?.[MARK]?.base,
  };
}

const syncHistory = () => {
  try {
    current = readHistory();
  } catch {
    current = null; // An inactive document may be denied even read access.
  }
};

const siteState = ({ state }) => {
  const { [MARK]: _, ...rest } = Object(state ?? {});
  try {
    return JSON.stringify(rest);
  } catch {
    return Symbol('unknown');
  }
};

const topDepth = () => Math.max(0, ...openStack.map((item) => item.depth ?? 0));

function trackOpenDialogs() {
  // Browsers skip entries added before the first gesture: a dialog opened on load gets its entry on the first tap.
  if (navigator.userActivation?.hasBeenActive === false) return;
  for (const item of openStack) {
    if (item.depth) continue;
    const top = topDepth();
    // An entry left by a dialog closed with X is reused, if the one below still keeps the page in place.
    if (!(current?.base && current.depth > top && lowered.has(Math.max(-1, current.index - 1)))) {
      try {
        const depth = Math.max(top, current.depth) + 1;
        lowState = siteState(current);
        keepScroll('manual');
        lowered.add(current.index);
        nativeHistory.pushState({ ...current.state, [MARK]: { depth, base: location.href } }, '');
      } catch (error) {
        warnOnce(MARK, 'History is not writable, Back will not close dialogs:', error);
        return;
      } finally {
        keepScroll(siteScroll);
      }
      syncHistory();
    }
    item.depth = current.depth;
  }
}

function onPopState(event) {
  const from = current;
  current = readHistory(event.state);
  if (!from) return;
  const ordered = from.index >= 0 && current.index >= 0;
  const step = current.index - from.index;
  const [was, now] = [siteState(from), siteState(current)];
  const below = !!from.base && current.depth < from.depth && current.address === from.base && [was, lowState].includes(now);
  const back = ordered ? step < 0 : below;
  const changed = current.address !== from.address || now !== was;
  // Only a single step off our entry or back onto it is ours; a longer jump goes to the site.
  const offOurs = back && (!ordered || step === -1) && !!from.base;
  const ours = offOurs || (ordered && step === 1 && !!current.base);
  if (ours) event.stopImmediatePropagation();
  if (ours && changed) {
    if (current.address !== from.address && current.address.split('#')[0] === from.address.split('#')[0]) hiddenHash = current.address;
    nativeHistory.replaceState(markState('replaceState', from.state), '', from.address);
    syncHistory();
  }

  const { index } = current;
  const held = offOurs || lowered.has(index);
  if (!held) siteScroll = history.scrollRestoration;
  const left = openStack.filter((item) => back && item.depth > (offOurs ? from.depth - 1 : current.depth)).reverse();
  for (const { dialog } of left) close(dialog, { reason: 'back', point: null });

  // WebKit puts the page back to the stored place after this event: the mode returns to the site's once that is over.
  const hop = ++hops;
  if (!held) return;
  setTimeout(() => {
    if (hop !== hops) return;
    keepScroll(siteScroll);
    lowered.delete(index);
    // Step past entries without a dialog (closed via X, left after reload) so no Back press is wasted.
    if (offOurs && !left.length) history.back();
  });
}

// The state a site passes in, plus our mark: an entry of ours stays ours, a new one gets the level of the open dialog.
// A copied mark is dropped.
function markState(method, state) {
  const depth = topDepth();
  const own = current?.state?.[MARK];
  const mark = method === 'pushState' ? depth && { depth } : (depth || own?.base) && own;
  const plain = state == null || [Object.prototype, null].includes(Object.getPrototypeOf(state));
  if (!plain || (!mark && !state?.[MARK])) return state;
  const { [MARK]: _, ...rest } = state ?? {};
  return mark ? { ...rest, [MARK]: mark } : Object.keys(rest).length ? rest : null;
}

function installHistory() {
  syncHistory();
  siteScroll = history.scrollRestoration;
  Object.defineProperty(history, 'scrollRestoration', {
    ...nativeScroll,
    set(mode) { keepScroll(mode); siteScroll = history.scrollRestoration; },
  });
  for (const method of ['pushState', 'replaceState']) {
    const original = history[method].bind(history);
    nativeHistory[method] = original;
    history[method] = (state, ...rest) => {
      original(markState(method, state), ...rest);
      syncHistory();
    };
  }
  // Also sees writes through a pushState / replaceState reference the site saved before this part loaded (Next.js).
  window.navigation?.addEventListener('currententrychange', ({ navigationType: type }) => {
    const mark = history.state?.[MARK];
    if (type === 'replace' ? current?.base && !mark : type === 'push' && mark?.base && mark.depth <= current?.depth) {
      const state = markState(`${type}State`, history.state);
      current = null;
      nativeHistory.replaceState(state, '');
    }
    if (type !== 'traverse') syncHistory();
  });
  window.addEventListener('popstate', onPopState, true);
  window.addEventListener('hashchange', (event) => {
    if (event.newURL === hiddenHash) event.stopImmediatePropagation();
    hiddenHash = null;
    syncHistory();
  }, true);
  window.addEventListener('pageshow', syncHistory);
}

// Visual viewport and keyboard visibility.

function installVisualViewport() {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  let frame = 0;
  const timers = new Set();

  // iOS Safari jumps when the keyboard opens with interactive-widget=resizes-content.
  const calmViewport = () => {
    const meta = document.querySelector('meta[name="viewport"]');
    if (meta && /resizes-content/i.test(meta.content)) {
      meta.content = meta.content.replace(/resizes-content/gi, 'resizes-visual');
    }
  };
  if (CSS.supports?.('-webkit-touch-callout', 'none')) {
    calmViewport();
    document.addEventListener('DOMContentLoaded', calmViewport);
  }

  const update = () => {
    frame = 0;
    const height = viewport?.height ?? window.innerHeight;
    const top = viewport?.offsetTop ?? 0;
    const layoutHeight = window.innerHeight;
    const bottom = Math.max(0, layoutHeight - height - top);
    const keyboardOpen = isEditable(document.activeElement) && bottom > 120;
    root.style.setProperty('--vv-height', `${height}px`);
    root.style.setProperty('--vv-top', `${top}px`);
    root.style.setProperty('--vv-bottom', `${bottom}px`);
    root.style.setProperty('--vv-layout-height', `${layoutHeight}px`);
    root.style.setProperty('--keyboard-open', keyboardOpen ? '1' : '0');
    root.dataset.keyboardOpen = keyboardOpen ? 'true' : 'false';
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const scheduleSettled = () => {
    schedule();
    for (const delay of [50, 150, 300]) {
      const id = setTimeout(() => {
        timers.delete(id);
        schedule();
      }, delay);
      timers.add(id);
    }
  };

  update();
  viewport?.addEventListener('resize', schedule);
  viewport?.addEventListener('scroll', schedule);
  window.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', scheduleSettled);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  document.addEventListener('focusin', scheduleSettled);
  document.addEventListener('focusout', scheduleSettled);
}

function ensureFocusedVisible(scroller, element) {
  if (!(scroller instanceof HTMLElement) || !(element instanceof HTMLElement)) return;
  const viewport = window.visualViewport;
  const reveal = () => {
    if (!element.isConnected) return;
    const item = element.getBoundingClientRect();
    const box = scroller.getBoundingClientRect();
    const vvTop = viewport?.offsetTop ?? 0;
    const visibleBottom = Math.min(box.bottom, vvTop + (viewport?.height ?? window.innerHeight));
    const topLimit = Math.max(box.top, vvTop);
    const pad = 16;
    let delta = 0;
    if (item.bottom > visibleBottom - pad) delta = item.bottom - visibleBottom + pad;
    else if (item.top < topLimit + pad) delta = item.top - topLimit - pad;
    if (delta) scroller.scrollBy({ top: delta, behavior: 'smooth' });
  };

  if (!viewport) {
    requestAnimationFrame(reveal);
    return;
  }

  const started = performance.now();
  const sig = () => [viewport.height, viewport.offsetTop, viewport.pageTop].map(Math.round).join(':');
  let prev = sig();
  let stable = 0;
  let done = false;
  let raf = 0;

  const finish = () => {
    if (done) return;
    done = true;
    viewport.removeEventListener('resize', check);
    viewport.removeEventListener('scroll', check);
    cancelAnimationFrame(raf);
    requestAnimationFrame(reveal);
  };

  const check = () => {
    if (done) return;
    const cur = sig();
    stable = cur === prev ? stable + 1 : 0;
    prev = cur;
    const elapsed = performance.now() - started;
    if ((elapsed >= 120 && stable >= 2) || elapsed >= 600) {
      finish();
      return;
    }
    raf = requestAnimationFrame(check);
  };

  viewport.addEventListener('resize', check);
  viewport.addEventListener('scroll', check);
  raf = requestAnimationFrame(check);
}

// --- While a dialog is open: scroll lock, touch guard, removal watcher ---

function lockScroll() {
  const html = document.documentElement;
  const { body } = document;
  const scrolls = (el) => getComputedStyle(el).overflow !== 'visible';
  // Lock only the element the viewport takes its overflow from. Locking both turns <body>
  // into a scroll box of its own and throws sticky headers off the screen.
  const el = scrolls(body) && !scrolls(html) ? body : html;
  const width = () => html.getBoundingClientRect().width;
  const before = width();
  scrollLock = {
    el,
    x: window.scrollX,
    y: window.scrollY,
    overflowX: el.style.overflowX,
    overflowY: el.style.overflowY,
    gutter: html.style.scrollbarGutter,
    padding: html.style.paddingRight,
  };
  if (window.innerWidth > html.clientWidth) html.style.scrollbarGutter = 'stable';
  el.style.overflow = 'hidden';
  // No gutter in older browsers, nor for styled bars on a Mac that hides its own.
  const lost = width() - before;
  if (lost > 0) html.style.paddingRight = `${parseFloat(getComputedStyle(html).paddingRight) + lost}px`;
}

function unlockScroll(restoreScroll) {
  const { el, x, y, overflowX, overflowY, gutter, padding } = scrollLock;
  const html = document.documentElement;
  scrollLock = null;
  el.style.overflow = '';
  el.style.overflowX = overflowX;
  el.style.overflowY = overflowY;
  html.style.scrollbarGutter = gutter;
  html.style.paddingRight = padding;
  if (restoreScroll && (window.scrollX !== x || window.scrollY !== y)) window.scrollTo(x, y);
}

// Can something between the finger and the dialog scroll along this axis?
function canPan(target, axis) {
  const { dialog } = openStack.at(-1);
  if (!dialog.contains(target) || target.closest('input, select, [contenteditable]')) return true;
  for (let el = target; el; el = el === dialog ? null : el.parentElement) {
    const style = getComputedStyle(el);
    const [overflow, room] = axis === 'x'
      ? [style.overflowX, el.scrollWidth - el.clientWidth]
      : [style.overflowY, el.scrollHeight - el.clientHeight];
    if (room > 0 && /auto|scroll/.test(overflow)) return true;
  }
  return false;
}

let touch = null;
const onTouchStart = ({ touches: [finger] }) => {
  touch = { x: finger.clientX, y: finger.clientY };
};
// Keeps iOS from dragging the page behind; decided once per gesture, pinch zoom is left alone.
const onTouchMove = (event) => {
  if (!touch || event.touches.length > 1) return;
  const { clientX, clientY } = event.touches[0];
  touch.pan ??= canPan(event.target, Math.abs(clientX - touch.x) > Math.abs(clientY - touch.y) ? 'x' : 'y');
  if (!touch.pan && event.cancelable) event.preventDefault();
};

// Closed by other code: dialog.close(), a removed `open` attribute, or the node taken out of the page
// (React unmount, Shopify section reload, innerHTML, Turbo) or moved, which takes it off the top layer.
let watcher = null;
const isModal = (dialog) => !CSS.supports('selector(:modal)') || dialog.matches(':modal');
function dropLostDialogs() {
  for (const { dialog } of [...openStack].reverse()) {
    if (dialog.isConnected && dialog.open && isModal(dialog)) continue;
    const reason = dialog.isConnected && !dialog.open ? 'native' : 'removed';
    // Without its `open` attribute a modal dialog would keep the page inert; close() needs it back.
    if (!dialog.open && isModal(dialog)) dialog.open = true;
    settle(dialog, { instant: true, reason });
  }
}

function holdPage() {
  lockScroll();
  watcher ??= new MutationObserver(dropLostDialogs);
  watcher.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
  document.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
  document.addEventListener('touchmove', onTouchMove, { passive: false });
}

function releasePage(restoreScroll) {
  if (!scrollLock) return;
  watcher.disconnect();
  document.removeEventListener('touchstart', onTouchStart, true);
  document.removeEventListener('touchmove', onTouchMove);
  touch = null;
  unlockScroll(restoreScroll);
}

// --- Triggers and focus ---

function labelTriggers() {
  for (const trigger of document.querySelectorAll('[data-open]:not([aria-controls])')) {
    const dialog = resolveDialog(trigger.getAttribute('data-open'));
    if (!dialog?.id) continue;
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.setAttribute('aria-expanded', String(dialog.open));
  }
}

function setExpanded(dialog, opener, expanded) {
  labelTriggers();
  const triggers = new Set(dialog.id ? document.querySelectorAll(`[aria-controls="${CSS.escape(dialog.id)}"]`) : []);
  if (opener) triggers.add(opener);
  for (const trigger of triggers) {
    if (dialog.id) trigger.setAttribute('aria-controls', dialog.id);
    trigger.setAttribute('aria-expanded', String(expanded));
  }
}

function resolveSide(dialog, opener) {
  if (!dialog.classList.contains('p-side')) return;
  if (dialog.dataset.side && !('sideAuto' in dialog.dataset)) return;
  const rect = opener?.getBoundingClientRect();
  const right = rect?.width && rect.left + rect.width / 2 > window.innerWidth / 2;
  dialog.dataset.side = right ? 'right' : 'left';
  dialog.dataset.sideAuto = 'true';
}

// Focus something that is not a control, leaving no ring (CSS) and no tabindex behind.
function focusPlace(el) {
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
    el.dataset.pFocus = '';
    el.addEventListener('blur', () => {
      el.removeAttribute('tabindex');
      delete el.dataset.pFocus;
    }, { once: true });
  }
  el.focus({ preventScroll: true });
}

function restoreFocus(opener) {
  const parent = openStack.at(-1)?.dialog;
  if (isVisibleFocusable(opener) && (!parent || parent.contains(opener))) opener.focus({ preventScroll: true });
  else if (parent) parent.focus({ preventScroll: true });
  else focusPlace(document.querySelector('main, [role="main"]') ?? document.body);
}

// --- Open and close ---

function finalizeClosing(dialog) {
  const entry = closingTimers.get(dialog);
  if (!entry) return;
  clearTimeout(entry.timer);
  dialog.removeEventListener('transitionend', entry.onEnd);
  closingTimers.delete(dialog);
  delete dialog.dataset.state;
  dialog.style.transform = '';
}

function emit(type, dialog, detail) {
  dialog.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail: { dialog, ...detail } }));
}

function open(target, { opener, point = tap } = {}) {
  if (typeof document === 'undefined') return false;
  init();
  const dialog = resolveDialog(target);
  if (!dialog?.isConnected) {
    warnOnce(target, 'openDialog: no such <dialog> in the page:', target);
    return false;
  }
  if (dialog.open) {
    const ours = openStack.some((item) => item.dialog === dialog);
    if (!ours) warnOnce(dialog, 'openDialog: already opened by other code, Back and the scroll lock do not cover it:', dialog);
    return false;
  }

  for (const closing of [...closingTimers.keys()]) finalizeClosing(closing);
  const active = document.activeElement === document.body ? null : document.activeElement;
  const from = opener instanceof HTMLElement ? opener : active;
  resolveSide(dialog, from);
  if (!hasAccessibleName(dialog)) {
    warnOnce(dialog, 'Dialog has no accessible name (add aria-labelledby or aria-label):', dialog);
  }
  if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');

  // "opening" keeps the closed look: a dialog without data-state is one that other code opened (see the CSS).
  dialog.dataset.state = 'opening';
  try {
    dialog.showModal();
  } catch (error) {
    delete dialog.dataset.state;
    warnOnce('showModal', 'This dialog cannot be opened:', dialog, error);
    return false;
  }
  if (!openStack.length) holdPage();
  openStack.push({ dialog, opener: from });
  // Force a style frame in the initial closed transform before transitioning to open.
  void dialog.offsetWidth;
  dialog.dataset.state = 'open';
  dialog.focus({ preventScroll: true });
  setExpanded(dialog, from, true);
  armGuard(point, OPEN_GUARD_MS, dialog);
  trackOpenDialogs();
  emit('dialog:open', dialog, { opener: from });
  return true;
}

function close(target, { reason = 'api', point } = {}) {
  const dialog = resolveDialog(target);
  if (!dialog?.open) return false;
  settle(dialog, { reason, point });
  return true;
}

function settle(dialog, { reason, point = tap, instant = false, focus = true }) {
  const index = openStack.findIndex((item) => item.dialog === dialog);
  const opener = index < 0 ? null : openStack.splice(index, 1)[0].opener;
  if (dialog.contains(document.activeElement)) document.activeElement.blur();
  setExpanded(dialog, opener, false);
  armGuard(point, DISMISS_GUARD_MS);
  if (!openStack.length) releasePage(reason !== 'anchor');

  finalizeClosing(dialog);
  dialog.style.transition = '';
  // A swiped sheet goes on down from the finger instead of turning back up.
  dialog.style.transform = reason === 'swipe' ? 'translate3d(0, 100%, 0)' : '';
  if (instant) {
    delete dialog.dataset.state;
  } else {
    // Keep display:flex across close() so the exit transition runs while the page is usable at once.
    dialog.dataset.state = 'closing';
    const onEnd = (event) => {
      if (event.target === dialog) finalizeClosing(dialog);
    };
    dialog.addEventListener('transitionend', onEnd);
    closingTimers.set(dialog, { onEnd, timer: setTimeout(finalizeClosing, CLOSE_FALLBACK_MS, dialog) });
  }
  if (dialog.open) dialog.close();

  if (focus) restoreFocus(opener);
  emit('dialog:close', dialog, { opener, reason });
}

function closeAllInstant(reason) {
  for (const { dialog } of [...openStack].reverse()) settle(dialog, { instant: true, focus: false, reason });
}

// --- Sheet swipe-down to dismiss ---

function installSheetSwipe() {
  let active = null;

  document.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const dialog = target.closest('dialog.p-sheet');
    if (!(dialog instanceof HTMLDialogElement) || !dialog.open) return;
    if (!target.closest('.p-handle, .p-header, [data-drag-handle]')) return;
    if (target.closest('button, a, input, textarea, select, [data-close]')) return;

    active = {
      dialog,
      pointerId: event.pointerId,
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: performance.now(),
      velocity: 0,
      dragging: false,
      captureEl: target.closest('.p-handle, .p-header, [data-drag-handle]'),
    };
  });

  document.addEventListener('pointermove', (event) => {
    if (!active || event.pointerId !== active.pointerId) return;
    const dy = event.clientY - active.startY;
    const now = performance.now();
    const dt = Math.max(1, now - active.lastTime);

    if (!active.dragging && dy > 4) {
      active.dragging = true;
      try {
        active.captureEl?.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic pointer events in tests may not support capture.
      }
      active.dialog.style.transition = 'none';
    }

    if (active.dragging) {
      active.velocity = (event.clientY - active.lastY) / dt;
      active.lastY = event.clientY;
      active.lastTime = now;
      active.dialog.style.transform = `translate3d(0, ${Math.max(0, dy)}px, 0)`;
    }
  });

  const finishSwipe = (event, cancelled) => {
    if (!active || event.pointerId !== active.pointerId) return;
    const state = active;
    active = null;
    const dy = event.clientY - state.startY;
    if (!state.dragging) return;
    state.dialog.style.transition = '';

    const releaseAge = performance.now() - state.lastTime;
    const effectiveVelocity = releaseAge > 80 ? 0 : state.velocity;
    const shouldClose =
      !cancelled &&
      (dy > SWIPE_DISTANCE_PX || (dy > 24 && effectiveVelocity > SWIPE_VELOCITY_PX_MS));

    if (shouldClose) {
      close(state.dialog, { reason: 'swipe', point: eventPoint(event) });
    } else {
      state.dialog.style.transform = '';
    }
  };

  document.addEventListener('pointerup', (e) => finishSwipe(e, false));
  document.addEventListener('pointercancel', (e) => finishSwipe(e, true));
}

// --- Taps: ghost-tap guard, outside press, triggers, links ---

let tap = null; // place of the press being handled now: code that opens or closes a dialog inside it is guarded too
let guard = null;
let guardTimer = 0;
let swallowing = false;

// Swallows a second tap on the spot where a dialog was just opened or closed.
function guardTap(event) {
  const point = eventPoint(event);
  tap = point;
  setTimeout(() => { if (tap === point) tap = null; });
  if (!point || !guard) return;
  const near = Math.hypot(point.x - guard.x, point.y - guard.y) <= GUARD_PX;
  // After opening only a dialog that is still open needs guarding (Back or Esc may have closed it).
  const hit = near && performance.now() <= guard.until && (guard.dialog?.open ?? true);
  // The rest of a swallowed gesture goes too, even when it ends after the time limit.
  if (event.type === 'pointerdown' || event.type === 'touchstart') swallowing = hit;
  if (!hit && !swallowing) return;
  if (event.cancelable) event.preventDefault();
  event.stopImmediatePropagation();
}

function armGuard(point, ms, dialog) {
  if (!point) return;
  guard = { ...point, dialog, until: performance.now() + ms };
  // Blocking touch listeners slow scrolling down, so they live only as long as the guard.
  const options = { capture: true, passive: false };
  for (const type of ['touchstart', 'touchend']) window.addEventListener(type, guardTap, options);
  clearTimeout(guardTimer);
  guardTimer = setTimeout(() => {
    guard = null;
    swallowing = false;
    for (const type of ['touchstart', 'touchend']) window.removeEventListener(type, guardTap, options);
  }, ms + 700);
}

// Outside press and "first tap only hides the keyboard", remembered from press to release.
let press = null;

function onPointerDown(event) {
  press = null;
  const dialog = openStack.at(-1)?.dialog;
  if (!dialog) return;
  const outside = isOutsideTarget(dialog, event);
  const active = document.activeElement;
  press = { dialog, outside };
  if (event.pointerType !== 'touch' || !isEditable(active) || !dialog.contains(active)) return;
  if (outside) press.outside = false;
  else if (event.target.closest?.('input, textarea, select, [contenteditable], button, a, label')) return;
  active.blur();
}

function dismissOutside(event) {
  const dialog = openStack.at(-1)?.dialog;
  if (dialog && press?.dialog === dialog && press.outside && isOutsideTarget(dialog, event)) {
    close(dialog, { reason: 'backdrop', point: eventPoint(event) });
  }
  press = null;
}

function focusSection(hash, opener) {
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Keep the raw id if the percent encoding is malformed.
  }
  const section = document.getElementById(id);
  const headings = 'h1, h2, h3, h4, h5, h6';
  if (!section) restoreFocus(opener);
  else if (document.activeElement !== section) {
    focusPlace(section.matches(headings) ? section : section.querySelector(headings) ?? section);
  }
}

const isPlainClick = (event) => !(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
const isEmptyLink = (link) => link?.getAttribute('href').trim() === '#'; // used as a button: nothing to go to

// A link inside a dialog: close at once and let the browser do the navigation itself.
function followLink(event) {
  const link = event.target.closest?.('a[href]');
  if (!(link instanceof HTMLAnchorElement) || !openStack.at(-1)?.dialog.contains(link)) return;
  if (event.defaultPrevented || !isPlainClick(event)) return;
  if (link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  if (!/^(https?|file):$/.test(link.protocol)) return;
  const samePage = link.hash && link.href.split('#')[0] === location.href.split('#')[0];
  const { opener } = openStack[0];
  closeAllInstant(samePage ? 'anchor' : 'navigate');
  if (!samePage) return;
  armGuard(eventPoint(event), DISMISS_GUARD_MS);
  setTimeout(focusSection, 0, link.hash, opener);
}

// The dialog a [data-close] belongs to, if this part opened it.
const closerDialog = (closer) => openStack.find(({ dialog }) => dialog === closer?.closest('dialog[open]'))?.dialog;

// <button type="submit" data-close> closes once the form is really sent, after the site's own submit handlers.
function onSubmit({ submitter }) {
  const dialog = submitter?.matches('[data-close]') && closerDialog(submitter);
  if (dialog) setTimeout(close, 0, dialog, { reason: 'close-button', point: tap });
}

// Seen in the capture phase (a site's stopPropagation cannot hide the tap), acted on after every other
// listener, so the site's own handlers run first and its preventDefault on a link is respected.
function onClick(event) {
  const trigger = event.target.closest?.('[data-open]');
  const dialog = trigger && resolveDialog(trigger.getAttribute('data-open'));
  if (trigger && !dialog) {
    warnOnce(trigger, `data-open="${trigger.getAttribute('data-open')}" matches no <dialog>:`, trigger);
  }
  const link = event.target.closest?.('a[href]');
  const closer = dialog ? null : event.target.closest?.('[data-close]');
  const closing = closerDialog(closer);
  const sends = closing && closer.form && closer.matches('[type="submit" i]');
  const goes = closing?.contains(link) && !isEmptyLink(link); // the link is around the closer or inside it
  const stays = isEmptyLink(link) && isPlainClick(event) && openStack.at(-1)?.dialog.contains(link);
  if (dialog || stays || (closing && !sends && !goes)) event.preventDefault();

  let timer = 0;
  const finish = (later) => {
    if (later && later !== event) return;
    clearTimeout(timer);
    window.removeEventListener('click', finish);
    if (dialog) {
      open(dialog, { opener: trigger, point: eventPoint(event) });
    } else {
      followLink(event);
      dismissOutside(event);
      if (closing && !sends) close(closing, { reason: 'close-button', point: eventPoint(event) });
    }
    trackOpenDialogs();
  };
  window.addEventListener('click', finish);
  timer = setTimeout(finish);
}

function init() {
  if (installed || typeof document === 'undefined') return;
  installed = true;

  installHistory();
  installVisualViewport();
  installSheetSwipe();
  labelTriggers();
  new MutationObserver((mutations) => {
    if (mutations.some((m) => [...m.addedNodes].some((node) => node.nodeType === 1))) labelTriggers();
  }).observe(document, { childList: true, subtree: true });

  for (const type of ['pointerdown', 'pointerup', 'click']) window.addEventListener(type, guardTap, true);
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('click', onClick, true);
  window.addEventListener('submit', onSubmit, true);
  window.addEventListener('keydown', () => {
    tap = null; // the timer that ends a press may run after a quick key
    trackOpenDialogs();
  }, true);

  // Intercept native Escape so closing runs our animation and state cleanup.
  document.addEventListener('cancel', (event) => {
    if (!openStack.some((item) => item.dialog === event.target)) return;
    event.preventDefault();
    close(event.target, { reason: 'escape' });
  }, true);

  // Keep focused input visible inside dialog scroller when mobile keyboard opens.
  document.addEventListener('focusin', ({ target }) => {
    const dialog = isEditable(target) && target.closest('dialog[open]');
    if (dialog) ensureFocusedVisible(target.closest('.p-body') || dialog, target);
  });

  // The phone keyboard must not be open when the user comes back to the tab.
  document.addEventListener('visibilitychange', () => {
    const active = document.activeElement;
    if (!document.hidden || !isEditable(active) || !matchMedia('(pointer: coarse)').matches) return;
    if (openStack.at(-1)?.dialog.contains(active)) active.blur();
  });
  window.addEventListener('pagehide', () => closeAllInstant('pagehide'));
}

// The same file can load twice (?v=1 and ?v=2): every copy hands out the first one.
const shared = (globalThis[Symbol.for('hazir-parca/pencere')] ??= { open, close, init });
export const openDialog = shared.open;
export const closeDialog = shared.close;
export const initDialogs = shared.init;
initDialogs();
