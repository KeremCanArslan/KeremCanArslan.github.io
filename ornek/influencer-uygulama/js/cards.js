// What a feed and a profile are made of: posts, announcements, and the people behind them.
import { readFile } from './chat-files.js';
import { OWN_PAGE, PLATFORMS } from './config.js';
import { ago, day, followers, money, pick, t } from './i18n.js';
import { icon } from './icons.js';
import { routeLink } from './screens/chat.js';
import * as store from './store.js';
import {
  avatarEl, el, fitStripEl, metaListEl, orderedFollowerPairs, otherLinksEl, photoEl, photoUrl, profileLinkEl,
} from './ui.js';

// The own page opens with everything on it, somebody else's as visitors see it.
export function personPath(viewer, kind, id) {
  const shown = kind === 'brand' ? store.getBrand() : store.getInfluencer();
  if (viewer === kind && shown?.id === id) return OWN_PAGE[kind];
  return `/${viewer}/${kind}/${encodeURIComponent(id)}`;
}

export function personLinkEl(ctx, viewer, kind, person, attrs, children) {
  return routeLink(ctx, personPath(viewer, kind, person.id), attrs, children);
}

export function agoEl(value) {
  return el('time', { class: 'chat-time', datetime: new Date(value).toISOString(), text: ago(value) });
}

// "€300 + Hotel stay", and below it what exactly that is.
export function rewardEl({ gives, budget, perk }) {
  const parts = gives.map(give => (give === 'money' ? budget && money(budget) : t(`give.${give}`))).filter(Boolean);
  const line = pick(perk);
  return el('div', { class: 'reward' }, [
    parts.length ? el('p', { class: 'reward__sum', text: parts.join(' + ') }) : null,
    line ? el('p', { class: 'reward__perk', text: line }) : null,
  ]);
}

function annMetaEl(ann) {
  return metaListEl([
    t('find.minShort', { x: followers(ann.min) }),
    t(`platform.${ann.platform}`),
    t('find.byShort', { x: day(ann.deadline) }),
    ...ann.types.map(type => t(`type.${type}`)),
  ]);
}

function cardHead(ctx, viewer, kind, person, at, extra) {
  return el('div', { class: 'card-head' }, [
    personLinkEl(ctx, viewer, kind, person, { class: 'card-head__who' }, [
      avatarEl(person, { small: true, pink: true }),
      el('span', { class: 'card-head__text' }, [
        el('span', { class: 'card-head__name', text: person.name }),
        agoEl(at),
      ]),
    ]),
    extra,
  ]);
}

// tagged: in a feed with posts the card says what it is. A closed one only shows on the own profile.
export function annCardEl(ctx, viewer, ann, { eager = false, tagged = false } = {}) {
  const fit = viewer === 'influencer' ? store.fit(ann.id) : null;
  const path = viewer === 'influencer' ? `/influencer/a/${ann.id}` : `/brand/${ann.own ? 'a' : 'ann'}/${ann.id}`;
  return el('article', { class: 'ann-item' }, [
    cardHead(ctx, viewer, 'brand', ann.brand, ann.at,
      !ann.open ? el('span', { class: 'pill pill--stone', text: t('mine.closed') })
        : tagged ? el('span', { class: 'pill pill--pink', text: t('feed.announcement') }) : null),
    routeLink(ctx, path, { class: 'ann-item__link' }, [
      el('div', { class: 'ann-photo' }, photoEl(ann.photo, { eager })),
      el('div', { class: 'ann-body' }, [
        el('h2', { class: 'ann-title', text: pick(ann.title) }),
        rewardEl(ann),
        annMetaEl(ann),
      ]),
      fit ? fitStripEl(fit) : null,
    ]),
    fit?.state === 'yes' ? el('div', { class: 'ann-actions' }, el('button', {
      type: 'button',
      class: 'btn btn--primary btn--inline',
      text: t('ann.apply'),
      'aria-label': `${t('ann.apply')}: ${pick(ann.title)}`,
      onClick: () => {
        ctx.navigate(path);
        ctx.openSheet('apply');
      },
    })) : null,
  ]);
}

// The announcements of one brand on its profile.
export function annSectionEl(ctx, viewer, title, list) {
  return el('section', {}, [
    el('div', { class: 'applicants-head' }, [
      el('h2', { class: 'applicants-title', text: title }),
    ]),
    list.length
      ? el('div', { class: 'ann-list' }, list.map(ann => annCardEl(ctx, viewer, ann)))
      : el('p', { class: 'applicants-note', text: t('brand.noOpen') }),
  ]);
}

// Addresses of the shared files, for as long as the post exists: a redraw shows them at once.
const urls = new Map();
const loading = new Map();
store.subscribe(() => {
  if (!urls.size) return;
  const used = new Set(store.posts().map(post => post.file?.id));
  for (const [id, url] of urls) {
    if (used.has(id)) continue;
    urls.delete(id);
    setTimeout(() => URL.revokeObjectURL(url), 10_000); // Safari can still be reading it
  }
});

function loadUrl(id) {
  if (!loading.has(id)) {
    loading.set(id, readFile(id).then(blob => {
      if (!(blob instanceof Blob)) return null;
      urls.set(id, URL.createObjectURL(blob));
      return urls.get(id);
    }).catch(() => null).finally(() => loading.delete(id)));
  }
  return loading.get(id);
}

const isVideo = (post) => Boolean(post.video || post.file?.type.startsWith('video/'));

const kindLabel = (post) => t(isVideo(post) ? 'posts.videoBy' : 'posts.photoBy', { name: post.owner.name });

const mediaLabel = (post) => pick(post.text) || kindLabel(post);

function postLinkEl(ctx, viewer, post, className, children) {
  const text = pick(post.text);
  return routeLink(ctx, `/${viewer}/post/${encodeURIComponent(post.id)}`, {
    class: className, 'aria-label': text ? `${kindLabel(post)}: ${text}` : kindLabel(post),
  }, children);
}

// One video at a time.
function pauseOthers(event) {
  for (const video of document.querySelectorAll('video')) if (video !== event.target) video.pause();
}

function videoEl(post, src, still) {
  return el('video', {
    src,
    poster: post.video ? photoUrl(post.video) : null,
    preload: post.video ? 'none' : 'metadata',
    playsinline: true,
    controls: !still,
    muted: still,
    'aria-label': still ? null : mediaLabel(post),
    onPlay: pauseOthers,
  });
}

const SAMPLE_RATIO = 1200 / 670;
const feedRatio = (ratio) => Math.min(1.91, Math.max(0.8, ratio));

// thumb: small in the grid. card: in a feed, where a tall one loses its top and bottom. full: all of it.
// still: a picture inside a link that says what it is.
function mediaEl(post, size, { still = false, eager = false } = {}) {
  const box = el('div', { class: `post-media post-media--${size}` });
  if (size === 'full') box.style.setProperty('--ratio', String(post.ratio ?? SAMPLE_RATIO));
  else if (size === 'card' && post.ratio) box.style.aspectRatio = String(feedRatio(post.ratio));
  const alt = still ? '' : mediaLabel(post);
  if (post.photo || (still && post.video)) {
    box.append(photoEl(post.photo || post.video, { eager, alt }));
  } else if (post.video) {
    box.append(videoEl(post, `./img/clips/${post.video}.mp4`, false));
  } else {
    // The file can arrive after the video sign, which stays on top.
    const show = (url) => {
      if (!url) box.prepend(el('p', { class: 'muted-copy', text: t('chat.fileMissing') }));
      // WebKit shows no frame before playback unless the address asks for a moment.
      else if (isVideo(post)) box.prepend(videoEl(post, `${url}#t=0.001`, still));
      else box.prepend(el('img', { src: url, alt, decoding: 'async' }));
    };
    if (urls.has(post.file.id)) show(urls.get(post.file.id));
    else loadUrl(post.file.id).then(show);
  }
  if (still && isVideo(post)) box.append(el('span', { class: 'post-media__play' }, icon('play', size === 'thumb' ? 16 : 28)));
  return box;
}

// Cut in the feed: a press opens the page of the post, where all of it shows, and a video plays there.
function cutMediaEl(ctx, viewer, post, eager) {
  const link = postLinkEl(ctx, viewer, post, 'post__open', [mediaEl(post, 'card', { still: true, eager })]);
  link.addEventListener('click', (event) => {
    if (!event.defaultPrevented) return; // opened in another tab
    document.querySelector('.post-media--full video')?.play().catch(() => { /* Not allowed: the controls are there. */ });
  });
  return link;
}

export function postCardEl(ctx, viewer, post, { eager = false, full = false } = {}) {
  const text = pick(post.text);
  const brand = post.forBrand;
  const isCut = !full && post.ratio && feedRatio(post.ratio) !== post.ratio;
  const madeFor = brand || post.forName ? t('feed.madeFor', { brand: brand?.name ?? post.forName }) : '';
  return el('article', { class: 'post' }, [
    cardHead(ctx, viewer, post.role, post.owner, post.createdAt),
    isCut ? cutMediaEl(ctx, viewer, post, eager) : mediaEl(post, full ? 'full' : 'card', { eager }),
    text || madeFor ? el('div', { class: 'post__body' }, [
      text ? el('p', { class: 'body-copy', text }) : null,
      brand ? personLinkEl(ctx, viewer, 'brand', brand, { class: 'btn-link', text: madeFor })
        : madeFor ? el('p', { class: 'muted-copy', text: madeFor }) : null,
    ]) : null,
  ]);
}

// Influencers show how many followers they have on each platform. Null when there are no links at all.
export function linksSectionEl(ctx, kind, person) {
  const pill = (platform, text) => profileLinkEl(ctx, {
    url: person.links[platform], sample: person.sample?.includes(platform), text,
  });
  const socials = kind === 'brand'
    ? PLATFORMS.map(platform => pill(platform, t(`platform.${platform}`))).filter(Boolean)
    : orderedFollowerPairs(person.followers).map(({ platform, count }) => {
      const text = t('app.followersOn', { n: followers(count), platform: t(`platform.${platform}`) });
      return pill(platform, text) || el('span', { class: 'muted-copy', text });
    });
  const links = [...socials, ...otherLinksEl(ctx, person.other)?.children ?? []];
  return links.length ? el('section', { class: 'profile-section' }, [
    el('h2', { class: 'section-label', text: t('links.title') }),
    el('div', { class: 'link-wrap' }, links),
  ]) : null;
}

export function shareBtnEl(ctx, role) {
  return el('button', {
    type: 'button',
    class: 'btn btn--secondary',
    text: t('share.button'),
    onClick: () => ctx.navigate(`/${role}/share`),
  });
}

// Three in a row, newest first.
export function postsSectionEl(ctx, viewer, kind, id, { own = false } = {}) {
  const list = store.posts({ role: kind, ownerId: id });
  return el('section', { class: 'profile-section' }, [
    el('h2', { class: 'section-label', text: t('posts.title') }),
    list.length ? el('ul', { class: 'post-grid' }, list.map(post => el('li', {},
      postLinkEl(ctx, viewer, post, 'post-grid__item', [mediaEl(post, 'thumb', { still: true })])))) : el('p', { class: 'muted-copy', text: t(own ? 'posts.emptyOwn' : 'posts.empty') }),
  ]);
}
