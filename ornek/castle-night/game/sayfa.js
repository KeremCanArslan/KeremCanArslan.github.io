import './pencere/pencere.js?v=2';

const heroLinks = document.querySelector('.hero-links');
const castleFilm = document.querySelector('.castle-film');
const stackedHero = matchMedia('(max-width: 43rem)');

function orderHeroLinks() {
  const focusedLink = heroLinks.contains(document.activeElement) ? document.activeElement : null;
  if (stackedHero.matches) castleFilm.after(heroLinks);
  else castleFilm.before(heroLinks);
  focusedLink?.focus({ preventScroll: true });
}

if (stackedHero.matches) orderHeroLinks();
stackedHero.addEventListener('change', orderHeroLinks);

const strip = document.querySelector('.castle-stills');
const stripPrevious = document.querySelector('.strip-prev');
const stripNext = document.querySelector('.strip-next');
const mouseLayout = matchMedia('(hover: hover) and (pointer: fine)');

function updateStripButtons() {
  const focused = document.activeElement;
  const remaining = strip.scrollWidth - strip.clientWidth - strip.scrollLeft;
  stripPrevious.hidden = !mouseLayout.matches || strip.scrollLeft <= 1;
  stripNext.hidden = !mouseLayout.matches || remaining <= 1;
  if ((focused === stripPrevious || focused === stripNext) && focused.hidden) {
    const available = [stripPrevious, stripNext].find((button) => !button.hidden);
    (available ?? strip.querySelector('button'))?.focus({ preventScroll: true });
  }
}

function stepStrip(direction) {
  const [first, second] = strip.children;
  const step = second.offsetLeft - first.offsetLeft;
  strip.scrollBy({ left: direction * step, behavior: 'instant' });
  updateStripButtons();
}

stripPrevious.addEventListener('click', () => stepStrip(-1));
stripNext.addEventListener('click', () => stepStrip(1));
strip.addEventListener('scroll', updateStripButtons, { passive: true });
mouseLayout.addEventListener('change', updateStripButtons);
new ResizeObserver(updateStripButtons).observe(strip);
updateStripButtons();

const viewer = document.querySelector('#photo-viewer');
const viewerImage = viewer.querySelector('.viewer-image img');
const viewerCaption = viewer.querySelector('.viewer-caption');
const previous = viewer.querySelector('.viewer-prev');
const next = viewer.querySelector('.viewer-next');
let photos = [];
let currentPhoto = 0;
let touchOrigin = null;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto].querySelector('img');
  viewerImage.src = photo.currentSrc || photo.src;
  viewerImage.width = Number(photo.getAttribute('width'));
  viewerImage.height = Number(photo.getAttribute('height'));
  viewerCaption.textContent = photos[currentPhoto].closest('figure').querySelector('figcaption').textContent;
}

viewer.addEventListener('dialog:open', ({ detail: { opener } }) => {
  photos = [...opener.closest('.stills').querySelectorAll('[data-open]')];
  showPhoto(photos.indexOf(opener));
  viewer.querySelector('.viewer-close').focus({ preventScroll: true });
});

previous.addEventListener('click', () => showPhoto(currentPhoto - 1));
next.addEventListener('click', () => showPhoto(currentPhoto + 1));

viewer.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(currentPhoto + (event.key === 'ArrowLeft' ? -1 : 1));
});

viewerImage.addEventListener('touchstart', (event) => {
  touchOrigin = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

viewerImage.addEventListener('touchend', (event) => {
  const start = touchOrigin;
  touchOrigin = null;
  if (!start || event.touches.length) return;
  const end = event.changedTouches[0];
  const x = end.clientX - start.clientX;
  const y = end.clientY - start.clientY;
  if (Math.abs(x) < 44 || Math.abs(x) < Math.abs(y) * 1.25) return;
  event.preventDefault();
  showPhoto(currentPhoto + (x < 0 ? 1 : -1));
}, { passive: false });

viewerImage.addEventListener('touchcancel', () => { touchOrigin = null; });

const videoControls = document.querySelector('#video-controls');
const NATIVE_EXIT_PAUSE_MS = 400;
const players = new Map();
const syncPlayers = () => players.forEach((sync) => sync());
const visibility = new IntersectionObserver((entries) => {
  for (const { target, intersectionRect } of entries) {
    players.get(target)(intersectionRect.height > 0 && intersectionRect.width > 0);
  }
});

function setupVideo(video) {
  const screen = video.closest('.screen');
  const download = video.closest('figure').querySelector('.film-download');
  screen.append(videoControls.content.cloneNode(true));
  const controls = screen.querySelector('.film-controls');
  const toggle = screen.querySelector('.film-toggle');
  const fullscreen = screen.querySelector('.film-full');
  const start = screen.querySelector('.film-start');
  const nativeFullscreen = typeof video.webkitEnterFullscreen === 'function';
  const useNativeFullscreen = nativeFullscreen && (/iPhone|iPod/.test(navigator.userAgent) ||
    !document.fullscreenEnabled);
  let onscreen = false;
  let manuallyPaused = false;
  let autoplayBlocked = false;
  let inNativeFullscreen = false;
  let nativePauseAt = null;
  let nativeExitAt = -Infinity;
  let fullscreenPending = false;
  let metadataRequest = null;
  let failed = false;

  const otherFullscreen = () => document.fullscreenElement && document.fullscreenElement !== screen;

  function refreshButtons() {
    screen.toggleAttribute('data-playing', !video.paused && !autoplayBlocked && !failed);
    start.hidden = failed || !autoplayBlocked;
    toggle.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
    fullscreen.setAttribute('aria-label', document.fullscreenElement === screen ? 'Exit fullscreen' : 'Enter fullscreen');
  }

  function showDownload() {
    failed = true;
    screen.dataset.failed = '';
    controls.hidden = true;
    download.hidden = false;
    refreshButtons();
  }

  function play(userStarted = false) {
    if (failed || (!userStarted && autoplayBlocked) || !video.paused) return;
    video.play().catch((error) => {
      if (error.name === 'NotAllowedError') autoplayBlocked = true;
      if (error.name === 'NotSupportedError' || video.error) showDownload();
      refreshButtons();
    });
  }

  function sync(isOnscreen = onscreen) {
    onscreen = isOnscreen;
    if (inNativeFullscreen || failed) return;
    const allowed = !document.hidden && !viewer.open && !otherFullscreen() &&
      (onscreen || document.fullscreenElement === screen);
    if (allowed && !manuallyPaused) play();
    else {
      metadataRequest?.abort();
      if (!video.paused) video.pause();
    }
  }

  function togglePlayback() {
    if (video.paused) {
      manuallyPaused = false;
      autoplayBlocked = false;
      play(true);
      const moveFocus = document.activeElement === start;
      refreshButtons();
      if (moveFocus) toggle.focus({ preventScroll: true });
    } else {
      manuallyPaused = true;
      metadataRequest?.abort();
      video.pause();
    }
  }

  async function enterNativeFullscreen() {
    if (!video.readyState) {
      const request = new AbortController();
      const { signal } = request;
      metadataRequest = request;
      manuallyPaused = false;
      autoplayBlocked = false;
      try {
        await new Promise((resolve, reject) => {
          video.addEventListener('loadedmetadata', resolve, { once: true, signal });
          video.addEventListener('error', () => reject(video.error), { once: true, signal });
          signal.addEventListener('abort', () => resolve(), { once: true });
          video.play().catch(reject);
        });
        if (signal.aborted) return;
      } finally {
        metadataRequest = null;
        request.abort();
      }
    }
    await video.webkitEnterFullscreen();
  }

  fullscreen.hidden = !useNativeFullscreen && !document.fullscreenEnabled;
  fullscreen.addEventListener('click', async () => {
    if (fullscreenPending) return;
    fullscreenPending = true;
    const exiting = !useNativeFullscreen && document.fullscreenElement === screen;
    try {
      if (useNativeFullscreen) await enterNativeFullscreen();
      else if (exiting) await document.exitFullscreen();
      else {
        try {
          await screen.requestFullscreen();
        } catch (error) {
          if (!nativeFullscreen) throw error;
          await enterNativeFullscreen();
        }
      }
    } catch {
      console.warn('Video fullscreen unavailable.');
      if (!exiting) {
        manuallyPaused = false;
        autoplayBlocked = false;
        play(true);
      }
    } finally {
      fullscreenPending = false;
    }
  });

  video.addEventListener('webkitbeginfullscreen', () => {
    inNativeFullscreen = true;
    nativePauseAt = video.paused ? -Infinity : null;
  });
  video.addEventListener('webkitendfullscreen', ({ timeStamp }) => {
    inNativeFullscreen = false;
    nativeExitAt = timeStamp;
    manuallyPaused = video.paused && nativePauseAt !== null &&
      nativeExitAt - nativePauseAt > NATIVE_EXIT_PAUSE_MS;
    sync();
  });
  video.addEventListener('play', () => {
    if (inNativeFullscreen) nativePauseAt = null;
    refreshButtons();
  });
  video.addEventListener('pause', ({ timeStamp }) => {
    if (inNativeFullscreen) nativePauseAt = timeStamp;
    else if (Math.abs(timeStamp - nativeExitAt) <= NATIVE_EXIT_PAUSE_MS) sync();
    refreshButtons();
  });
  video.addEventListener('playing', () => {
    autoplayBlocked = false;
    refreshButtons();
  });
  video.addEventListener('error', showDownload);
  toggle.addEventListener('click', togglePlayback);
  start.addEventListener('click', togglePlayback);
  document.addEventListener('fullscreenchange', refreshButtons);
  video.controls = false;
  if (video.error) showDownload();
  players.set(video, sync);
  visibility.observe(video);
}

document.querySelectorAll('.screen video').forEach(setupVideo);
document.addEventListener('visibilitychange', syncPlayers);
document.addEventListener('fullscreenchange', syncPlayers);
viewer.addEventListener('dialog:open', syncPlayers);
viewer.addEventListener('dialog:close', syncPlayers);
