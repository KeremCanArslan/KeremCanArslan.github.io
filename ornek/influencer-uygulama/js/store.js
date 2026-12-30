import { MESSAGES, PHOTOS, PLATFORMS, TYPES } from './config.js';
import { MAX_OTHER_LINKS, profileLink, webLink } from './links.js';
import { SAMPLE } from './sample.js';

const STORAGE_KEY = 'briefina-demo-v2';
// The old version's record: only its language is read, it is never written or removed.
const OLD_STORAGE_KEY = 'briefina-demo-v1';
const VERSION = 2;
// About 120 KB of picture, as a data address.
export const MAX_PHOTO_CHARS = 164000;
const PHOTO_DATA = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/;
const AVATAR = /^a[1-8]$/;
const PLANS = ['monthly', 'yearly'];
const STATUS_ORDER = ['pending', 'accepted', 'declined'];
const FIT_STATUS = { pending: 'applied', accepted: 'accepted', declined: 'declined' };
const listeners = new Set();
const saveFailureListeners = new Set();

let state = freshState();
let storage;
let windowSource;
let onChange;
let lastRecord = null;
let clock = () => new Date();

function copy(value) {
  return JSON.parse(JSON.stringify(value));
}

function freshState(lang = 'en') {
  const { brands, influencers, announcements, applications } = copy(SAMPLE);
  for (const brand of brands) brand.plan ??= 'monthly';
  for (const profile of [...brands, ...influencers]) {
    profile.links ??= {};
    profile.other ??= [];
  }
  return {
    version: VERSION,
    nextId: 1,
    settings: { lang },
    brandId: null,
    influencerId: null,
    ownBrandId: null,
    ownInfluencerId: null,
    brands,
    influencers,
    announcements,
    applications,
    drafts: {},
  };
}

function parseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const local = new Date(`${value}T00:00:00`);
  if (local.getFullYear() !== year || local.getMonth() !== month - 1 || local.getDate() !== day) return null;
  return local;
}

function offsetDate(base, offset) {
  const date = new Date(base);
  date.setDate(date.getDate() + offset);
  date.setHours(0, 0, 0, 0);
  return date;
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function fieldsAreStrings(record, fields) {
  return fields.every(field => typeof record[field] === 'string');
}

function isCopy(value) {
  return typeof value === 'string' || (isObject(value) && typeof value.en === 'string'
    && Object.values(value).every(text => typeof text === 'string'));
}

function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

export function isPhoto(value) {
  return typeof value === 'string' && value.length <= MAX_PHOTO_CHARS && PHOTO_DATA.test(value);
}

function isAvatar(value) {
  return typeof value === 'string' && AVATAR.test(value);
}

// What influencers and brands share: links, own picture and the mark of made-up sample profiles.
function validProfile({ links, other, photo, avatar, sample }) {
  return isObject(links)
    && Object.entries(links).every(([platform, url]) => PLATFORMS.includes(platform) && profileLink(platform, url).url === url)
    && Array.isArray(other) && other.length <= MAX_OTHER_LINKS && other.every(url => webLink(url).url === url)
    && (photo === undefined || isPhoto(photo))
    && (avatar === undefined || isAvatar(avatar))
    && (sample === undefined || (Array.isArray(sample) && sample.every(platform => PLATFORMS.includes(platform))));
}

function validList(list, validate) {
  return Array.isArray(list) && list.every(row => isObject(row) && typeof row.id === 'string' && validate(row))
    && new Set(list.map(row => row.id)).size === list.length;
}

function validState(record) {
  if (!isObject(record) || record.version !== VERSION || !isCount(record.nextId) || record.nextId < 1
    || !isObject(record.settings) || typeof record.settings.lang !== 'string'
    || !Object.hasOwn(MESSAGES, record.settings.lang)
    || !isObject(record.drafts) || !Object.values(record.drafts).every(isObject)) return false;

  if (!validList(record.brands, brand => fieldsAreStrings(brand, ['name', 'city', 'email'])
    && TYPES.includes(brand.sector) && (brand.plan === null || PLANS.includes(brand.plan))
    && validProfile(brand))) return false;
  if (!validList(record.influencers, influencer => fieldsAreStrings(influencer, ['name', 'city', 'email'])
    && Array.isArray(influencer.types) && influencer.types.length > 0
    && influencer.types.every(type => TYPES.includes(type))
    && new Set(influencer.types).size === influencer.types.length
    && validProfile(influencer) && isObject(influencer.followers)
    && Object.entries(influencer.followers).every(([platform, count]) => PLATFORMS.includes(platform) && isCount(count)))) {
    return false;
  }

  const brands = new Set(record.brands.map(brand => brand.id));
  const influencers = new Set(record.influencers.map(influencer => influencer.id));
  if (!SAMPLE.brands.every(brand => brands.has(brand.id))
    || !SAMPLE.influencers.every(influencer => influencers.has(influencer.id))
    || (record.brandId !== null && !brands.has(record.brandId))
    || (record.influencerId !== null && !influencers.has(record.influencerId))
    || (record.ownBrandId !== null && !brands.has(record.ownBrandId))
    || (record.ownInfluencerId !== null && !influencers.has(record.ownInfluencerId))) return false;

  if (!validList(record.announcements, ann => brands.has(ann.brandId) && isCopy(ann.title) && isCopy(ann.desc)
    && PLATFORMS.includes(ann.platform) && TYPES.includes(ann.type) && PHOTOS.includes(ann.photo)
    && isCount(ann.min) && Number.isFinite(ann.budget) && typeof ann.closed === 'boolean'
    && (ann.deadlineIn === undefined
      ? parseDate(ann.deadline) !== null && Number.isFinite(ann.createdAt)
      : Number.isInteger(ann.deadlineIn) && isCount(ann.createdAgo)))) return false;

  const announcements = new Set(record.announcements.map(ann => ann.id));
  const pairs = new Set();
  return SAMPLE.announcements.every(ann => announcements.has(ann.id))
    && validList(record.applications, app => {
      const pair = JSON.stringify([app.annId, app.infId]);
      if (pairs.has(pair)) return false;
      pairs.add(pair);
      return announcements.has(app.annId) && influencers.has(app.infId)
        && STATUS_ORDER.includes(app.status) && isCopy(app.note) && typeof app.seenByBrand === 'boolean'
        && (app.seenByInfluencer === undefined || typeof app.seenByInfluencer === 'boolean')
        && (app.ago === undefined ? Number.isFinite(app.createdAt) : isCount(app.ago));
    });
}

function loadRecord(raw) {
  try {
    const record = JSON.parse(raw);
    if (isObject(record)) {
      // Records saved before own accounts were kept: the open account is the own one.
      if (record.ownBrandId === undefined) record.ownBrandId = record.brandId;
      if (record.ownInfluencerId === undefined) record.ownInfluencerId = record.influencerId;
    }
    if (validState(record)) return record;
  } catch { /* Invalid record. */ }
  return freshState();
}

// The language picked in the old version, as long as this one has saved nothing.
function oldLang() {
  try {
    if (storage.getItem(STORAGE_KEY) !== null) return undefined;
    const lang = JSON.parse(storage.getItem(OLD_STORAGE_KEY))?.settings?.lang;
    return typeof lang === 'string' && Object.hasOwn(MESSAGES, lang) ? lang : undefined;
  } catch {
    return undefined;
  }
}

// external: the change includes something another window wrote.
function notify(external) {
  onChange?.();
  for (const listener of listeners) listener(external);
}

function contentOf(record) {
  return JSON.stringify({ ...record, drafts: null });
}

// Drafts are taken over as well, but only new content counts as a change.
function receive(raw) {
  if (raw === lastRecord) return false;
  const before = contentOf(state);
  state = loadRecord(raw);
  lastRecord = raw;
  return contentOf(state) !== before;
}

function refresh() {
  if (!storage) return false;
  try {
    return receive(storage.getItem(STORAGE_KEY));
  } catch {
    storage = undefined;
    return false;
  }
}

function onStorage(event) {
  if (!storage || (event.key !== STORAGE_KEY && event.key !== null)) return;
  if (event.storageArea && event.storageArea !== storage) return;
  // Read the latest record even when older browser events are still queued.
  const changed = event.storageArea ? refresh() : receive(event.newValue ?? null);
  if (changed) notify(true);
}

export function init(options = {}) {
  windowSource?.removeEventListener('storage', onStorage);
  windowSource = typeof window === 'undefined' ? undefined : window;
  clock = options.now ?? (() => new Date());
  onChange = options.onChange;
  try {
    storage = options.storage === undefined ? windowSource?.localStorage : options.storage;
  } catch {
    storage = undefined;
  }
  lastRecord = null;
  state = freshState(oldLang());
  refresh();
  windowSource?.addEventListener('storage', onStorage);
}

export function isPersistent() {
  return Boolean(storage);
}

// Reads what another window wrote without waiting for its storage event.
export function sync() {
  if (refresh()) notify(true);
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function update(mutate) {
  const refreshed = refresh();
  const result = mutate();
  if (result !== false) {
    if (storage) {
      try {
        const raw = JSON.stringify(state);
        storage.setItem(STORAGE_KEY, raw);
        lastRecord = raw;
      } catch {
        storage = undefined;
        // After the screen that made the change has said what it has to say.
        setTimeout(() => { for (const listener of saveFailureListeners) listener(); }, 0);
      }
    }
    notify(refreshed);
  } else if (refreshed) {
    notify(true);
  }
  return result;
}

export function onSaveFailed(fn) {
  saveFailureListeners.add(fn);
  return () => saveFailureListeners.delete(fn);
}

// Whether a picture still fits next to what is saved, with room to spare for the draft copy.
export function hasRoomFor(text) {
  if (!storage) return true;
  const key = `${STORAGE_KEY}-room`;
  try {
    storage.setItem(key, text + text);
    return true;
  } catch {
    return false;
  } finally {
    try {
      storage.removeItem(key);
    } catch { /* Nothing was written. */ }
  }
}

export function getSettings() {
  return { ...state.settings };
}

export function setLang(lang) {
  update(() => {
    if (typeof lang !== 'string' || !Object.hasOwn(MESSAGES, lang) || state.settings.lang === lang) return false;
    state.settings.lang = lang;
  });
}

function search(list, id) {
  return list.find(row => row.id === id);
}

function lookup(list, id) {
  const row = search(list, id);
  return row ? copy(row) : null;
}

function newId(prefix, list) {
  let id;
  do {
    id = `${prefix}-${state.nextId++}`;
  } while (search(list, id));
  return id;
}

export function brandById(id) {
  return lookup(state.brands, id);
}

export function influencerById(id) {
  return lookup(state.influencers, id);
}

export function getBrand() {
  return brandById(state.brandId);
}

export function getInfluencer() {
  return influencerById(state.influencerId);
}

export function useBrandForDemo(brandId) {
  return update(() => {
    if (state.brandId === brandId || !search(state.brands, brandId)) return false;
    state.brandId = brandId;
    return true;
  });
}

export function useInfluencerForDemo(influencerId) {
  return update(() => {
    if (state.influencerId === influencerId || !search(state.influencers, influencerId)) return false;
    state.influencerId = influencerId;
    return true;
  });
}

export function getOwnBrand() {
  return brandById(state.ownBrandId);
}

export function getOwnInfluencer() {
  return influencerById(state.ownInfluencerId);
}

export function returnToOwnBrand() {
  return useBrandForDemo(state.ownBrandId);
}

export function returnToOwnInfluencer() {
  return useInfluencerForDemo(state.ownInfluencerId);
}

export function useSampleBrand() {
  return update(() => {
    const id = SAMPLE.sampleBrandAccount;
    if (state.brandId === id && state.ownBrandId === id) return false;
    state.brandId = id;
    state.ownBrandId = id;
    return true;
  });
}

export function useSampleInfluencer() {
  return update(() => {
    const id = SAMPLE.sampleInfluencerAccount;
    if (state.influencerId === id && state.ownInfluencerId === id) return false;
    state.influencerId = id;
    state.ownInfluencerId = id;
    return true;
  });
}

// Links are stored the one way links.js writes them; anything it cannot read is left out.
function profileDetails({ links, other, photo, avatar }) {
  const details = {
    links: Object.fromEntries(PLATFORMS
      .map(platform => [platform, profileLink(platform, links?.[platform]).url])
      .filter(([, url]) => url)),
    other: [...new Set((Array.isArray(other) ? other : []).map(value => webLink(value).url).filter(Boolean))]
      .slice(0, MAX_OTHER_LINKS),
  };
  if (isPhoto(photo)) details.photo = photo;
  else if (isAvatar(avatar)) details.avatar = avatar;
  return details;
}

// Object.assign keeps what the new details leave out: a removed picture has to go first.
function replaceDetails(record, details) {
  delete record.photo;
  delete record.avatar;
  Object.assign(record, details);
}

function brandDetails(input) {
  const { name, sector, city, email } = input;
  const details = { name, sector, city, email };
  if (!TYPES.includes(sector) || !fieldsAreStrings(details, ['name', 'city', 'email'])) return null;
  return { ...details, ...profileDetails(input) };
}

export function createBrand(input) {
  update(() => {
    const details = brandDetails(input);
    if (!details) return false;
    const id = newId('brand', state.brands);
    state.brands.push({ ...details, id, plan: null });
    state.brandId = id;
    state.ownBrandId = id;
  });
}

export function updateBrand(input) {
  update(() => {
    const details = brandDetails(input);
    const brand = search(state.brands, state.brandId);
    if (!details || !brand) return false;
    replaceDetails(brand, details);
  });
}

export function setPlan(plan) {
  update(() => {
    const brand = search(state.brands, state.brandId);
    if (!brand || brand.plan === plan || !PLANS.includes(plan)) return false;
    brand.plan = plan;
  });
}

export function hasMembership() {
  return PLANS.includes(search(state.brands, state.brandId)?.plan);
}

function influencerDetails(input) {
  const { name, city, email, types, followers } = input;
  const details = { name, city, email, types: TYPES.filter(type => Array.isArray(types) && types.includes(type)) };
  if (!details.types.length || !fieldsAreStrings(details, ['name', 'city', 'email']) || !isObject(followers)) return null;
  Object.assign(details, profileDetails(input));
  details.followers = Object.fromEntries(PLATFORMS
    .filter(platform => isCount(followers[platform]))
    .map(platform => [platform, followers[platform]]));
  return details;
}

export function createInfluencer(input) {
  update(() => {
    const details = influencerDetails(input);
    if (!details) return false;
    const id = newId('influencer', state.influencers);
    state.influencers.push({ ...details, id });
    state.influencerId = id;
    state.ownInfluencerId = id;
  });
}

export function updateInfluencer(input) {
  update(() => {
    const details = influencerDetails(input);
    const influencer = search(state.influencers, state.influencerId);
    if (!details || !influencer) return false;
    replaceDetails(influencer, details);
  });
}

function deadlineFor(ann, today) {
  return ann.deadlineIn === undefined ? parseDate(ann.deadline) : offsetDate(today, ann.deadlineIn);
}

function isOpen(ann, today) {
  return !ann.closed && deadlineFor(ann, today) >= today;
}

function announcementItem(ann, today) {
  const { id, brandId, photo, type, platform, min, budget, title, desc } = ann;
  return {
    id, brand: brandById(brandId), photo, type, platform, min, budget,
    deadline: deadlineFor(ann, today), title: copy(title), desc: copy(desc),
    open: isOpen(ann, today), own: brandId === state.brandId,
  };
}

function announcementTime(ann, today) {
  return ann.createdAt ?? +offsetDate(today, -ann.createdAgo);
}

export function announcements({ type, platform, minBudget, maxNeed, onlyFit } = {}) {
  const today = offsetDate(clock(), 0);
  return state.announcements.filter(ann => isOpen(ann, today)
    && (!type || ann.type === type) && (!platform || ann.platform === platform)
    && (minBudget == null || ann.budget >= minBudget) && (maxNeed == null || ann.min <= maxNeed)
    && (!onlyFit || fitFor(ann, today).state === 'yes'))
    .sort((a, b) => announcementTime(b, today) - announcementTime(a, today))
    .map(ann => announcementItem(ann, today));
}

export function announcement(id) {
  const ann = search(state.announcements, id);
  return ann ? announcementItem(ann, offsetDate(clock(), 0)) : null;
}

export function myAnnouncements() {
  const today = offsetDate(clock(), 0);
  return state.announcements.filter(ann => ann.brandId === state.brandId)
    .sort((a, b) => announcementTime(b, today) - announcementTime(a, today))
    .map(ann => {
      const counts = { total: 0, waiting: 0, accepted: 0, declined: 0, unseen: 0 };
      for (const app of state.applications) {
        if (app.annId !== ann.id) continue;
        counts.total++;
        counts[app.status === 'pending' ? 'waiting' : app.status]++;
        if (!app.seenByBrand) counts.unseen++;
      }
      return { ...announcementItem(ann, today), counts };
    });
}

export function addAnnouncement({ type, platform, min, title, desc, photo, budget, deadline }) {
  return update(() => {
    if (!hasMembership() || !TYPES.includes(type) || !PLATFORMS.includes(platform) || !PHOTOS.includes(photo)
      || !isCount(min) || !Number.isFinite(budget) || typeof title !== 'string' || typeof desc !== 'string'
      || !parseDate(deadline)) return false;
    const id = newId('ann', state.announcements);
    state.announcements.unshift({
      id, brandId: state.brandId, type, platform, min, title, desc, photo, budget, deadline,
      createdAt: +new Date(clock()), closed: false,
    });
    return id;
  }) || null;
}

function ownedAnnouncement(id) {
  return state.announcements.find(ann => ann.id === id && ann.brandId === state.brandId);
}

export function closeAnnouncement(id) {
  return update(() => {
    const ann = ownedAnnouncement(id);
    if (!ann || ann.closed) return false;
    ann.closed = true;
    return true;
  });
}

export function reopenAnnouncement(id) {
  let reopened = false;
  update(() => {
    const ann = ownedAnnouncement(id);
    const today = offsetDate(clock(), 0);
    if (!ann || deadlineFor(ann, today) < today) return false;
    reopened = true;
    if (!ann.closed) return false;
    ann.closed = false;
    return true;
  });
  return reopened;
}

function fitFor(ann, today) {
  if (!ann) return { state: 'closed', have: null, min: null, platform: null };
  const { platform, min } = ann;
  const influencer = search(state.influencers, state.influencerId);
  const have = influencer?.followers[platform] ?? null;
  const existing = state.applications.find(app => app.annId === ann.id && app.infId === state.influencerId);
  let result;
  if (existing) result = FIT_STATUS[existing.status];
  else if (!isOpen(ann, today)) result = 'closed';
  else if (have === null) result = 'noPlatform';
  else if (have < min) result = 'low';
  else result = 'yes';
  return { state: result, have, min, platform };
}

export function fit(annId) {
  return fitFor(search(state.announcements, annId), offsetDate(clock(), 0));
}

function applicationDate(app, today) {
  return app.createdAt === undefined ? offsetDate(today, -app.ago) : new Date(app.createdAt);
}

export function applicationsFor(annId) {
  const today = offsetDate(clock(), 0);
  return state.applications.filter(app => app.annId === annId)
    .map(({ id, infId, note, status, seenByBrand, ...timing }) => ({
      id, influencer: influencerById(infId), note: copy(note), status,
      date: applicationDate(timing, today), seenByBrand,
    }))
    .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || b.date - a.date);
}

export function apply(annId, note) {
  let reason;
  const applied = update(() => {
    const now = new Date(clock());
    const result = fitFor(search(state.announcements, annId), offsetDate(now, 0));
    if (result.state !== 'yes') {
      reason = result.state;
      return false;
    }
    state.applications.unshift({
      id: newId('app', state.applications), annId, infId: state.influencerId, note: String(note ?? ''),
      status: 'pending', createdAt: +now, seenByBrand: false, seenByInfluencer: true,
    });
    return true;
  });
  return applied ? { ok: true } : { ok: false, reason };
}

export function withdraw(appId) {
  return update(() => {
    const index = state.applications.findIndex(app =>
      app.id === appId && app.infId === state.influencerId && app.status === 'pending');
    if (index === -1) return false;
    state.applications.splice(index, 1);
    return true;
  });
}

// from: when given, the status changes only if this is still the current one.
export function setStatus(appId, status, from) {
  return update(() => {
    const app = search(state.applications, appId);
    if (from !== undefined && app?.status !== from) return false;
    if (!app || !ownedAnnouncement(app.annId) || !STATUS_ORDER.includes(status) || app.status === status) return false;
    app.status = status;
    app.seenByBrand = true;
    app.seenByInfluencer = status === 'pending';
    return true;
  });
}

export function myApplications() {
  const today = offsetDate(clock(), 0);
  return state.applications.filter(app => app.infId === state.influencerId)
    .map(app => ({
      id: app.id, announcement: announcementItem(search(state.announcements, app.annId), today),
      note: copy(app.note), status: app.status, date: applicationDate(app, today),
      seenByInfluencer: app.seenByInfluencer ?? app.status === 'pending',
    }))
    .sort((a, b) => b.date - a.date);
}

export function markBrandSeen(annId) {
  update(() => {
    if (!ownedAnnouncement(annId)) return false;
    const unread = state.applications.filter(app => app.annId === annId && !app.seenByBrand);
    for (const app of unread) app.seenByBrand = true;
    return unread.length > 0;
  });
}

function unreadDecisions(influencerId) {
  return state.applications.filter(app =>
    app.infId === influencerId && app.status !== 'pending' && !app.seenByInfluencer);
}

export function markInfluencerSeen() {
  update(() => {
    const unread = unreadDecisions(state.influencerId);
    for (const app of unread) app.seenByInfluencer = true;
    return unread.length > 0;
  });
}

export function unseenForBrand(brandId = state.brandId) {
  const ownIds = new Set(state.announcements.filter(ann => ann.brandId === brandId).map(ann => ann.id));
  return state.applications.filter(app => !app.seenByBrand && ownIds.has(app.annId)).length;
}

export function unseenForInfluencer(influencerId = state.influencerId) {
  return unreadDecisions(influencerId).length;
}

export function getDraft(name) {
  return Object.hasOwn(state.drafts, name) ? copy(state.drafts[name]) : null;
}

export function setDraft(name, obj) {
  update(() => {
    if (typeof name !== 'string' || !isObject(obj)) return false;
    state.drafts = { ...state.drafts, [name]: copy(obj) };
  });
}

export function clearDraft(name) {
  update(() => {
    if (!Object.hasOwn(state.drafts, name)) return false;
    delete state.drafts[name];
  });
}

export function restart() {
  update(() => {
    state = freshState(state.settings.lang);
  });
}
