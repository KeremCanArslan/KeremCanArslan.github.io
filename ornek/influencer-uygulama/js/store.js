import { MESSAGES, PHOTOS, PLATFORMS, TYPES } from './config.js';
import { isWebLink, MAX_OTHER_LINKS, otherProfileLink, profileLink } from './links.js';
import { hasContact, hasContactInFileName } from './contact.js';
import { clearFiles, MAX_FILES, MAX_FILE_BYTES, removeFiles, saveFiles, withChatWrite } from './chat-files.js';
import { SAMPLE, SAMPLE_CHAT_PHOTOS, SAMPLE_CHATS } from './sample.js';

const STORAGE_KEY = 'briefina-demo-v3';
const OLD_STORAGE_KEYS = ['briefina-demo-v2', 'briefina-demo-v1'];
const VERSION = 3;
export const MAX_MESSAGE_CHARS = 1000;
const CHAT_ROLES = ['brand', 'influencer'];
// About 120 KB of picture, as a data address.
export const MAX_PHOTO_CHARS = 164000;
const PHOTO_DATA = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/;
const AVATAR = /^(?:a[1-8]|b[1-9])$/;
const PLANS = ['monthly', 'yearly'];
const STATUS_ORDER = ['pending', 'accepted', 'declined'];
const FIT_STATUS = { pending: 'applied', accepted: 'accepted', declined: 'declined' };
const SHARED_APPLICATION = SAMPLE.applications.find(app => app.id === 'p10');
const listeners = new Set();
const saveFailureListeners = new Set();

let storage;
let memoryOnly = false; // no storage from the start: everything lives in this page
let windowSource;
let onChange;
let lastRecord = null;
let clock = () => new Date();
let state = freshState();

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
    round: 0, // how often the demo started over: sample conversations have the same id every time
    sharedChatSeeded: true,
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
    chats: sampleChats(applications),
    drafts: {},
  };
}

function newChat(id, createdAt) {
  return { id, createdAt, messages: [], read: { brand: 0, influencer: 0 } };
}

// On the day of the application, so everything is over by yesterday.
function sampleChats(applications) {
  return applications.filter(app => app.status === 'accepted').map(app => {
    const day = offsetDate(clock(), -app.ago);
    const photo = SAMPLE_CHAT_PHOTOS[app.id];
    const messages = SAMPLE_CHATS[app.id].map(({ from, hour, minute, text, withPhoto }, i) => ({
      id: `example-${app.id}-${i}`,
      from,
      at: new Date(day).setHours(hour, minute),
      text: Object.fromEntries(Object.entries(MESSAGES).map(([lang, strings]) => [lang, strings[text]])),
      files: withPhoto ? [{ id: `photo-${app.id}`, name: `${photo.photo}.webp`, type: 'image/webp', size: photo.size }] : [],
    }));
    return {
      ...newChat(app.id, messages[0].at), messages, read: { brand: messages.length, influencer: messages.length },
    };
  });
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
    && Array.isArray(other) && other.length <= MAX_OTHER_LINKS && other.every(isWebLink)
    && (photo === undefined || isPhoto(photo))
    && (avatar === undefined || isAvatar(avatar))
    && (sample === undefined || (Array.isArray(sample) && sample.every(platform => PLATFORMS.includes(platform))));
}

function validList(list, validate) {
  return Array.isArray(list) && list.every(row => isObject(row) && typeof row.id === 'string' && validate(row))
    && new Set(list.map(row => row.id)).size === list.length;
}

// A saved record is only checked for its form. What a text may say is checked where it is written:
// a rule that changes later must not throw away the whole record.
function validFile(file) {
  return fieldsAreStrings(file, ['id', 'name', 'type']) && file.id.length > 0 && file.name.length > 0
    && file.name.length <= 255 && file.type.length <= 128
    && isCount(file.size) && file.size > 0 && file.size <= MAX_FILE_BYTES;
}

function validMessageText(text) {
  return typeof text === 'string' && [...text].length <= MAX_MESSAGE_CHARS;
}

function validMessage(message) {
  return CHAT_ROLES.includes(message.from) && validTime(message.at) && isCopy(message.text)
    && (typeof message.text === 'string' ? validMessageText(message.text)
      : Object.values(message.text).every(validMessageText))
    && Array.isArray(message.files) && message.files.length <= MAX_FILES && validList(message.files, validFile)
    && (typeof message.text === 'string' ? Boolean(message.text.trim()) || message.files.length > 0
      : Boolean(message.text.en.trim()));
}

function validTime(value) {
  return Number.isFinite(value) && Math.abs(value) <= 8.64e15;
}

function validTypes(types) {
  return Array.isArray(types) && types.length > 0 && types.every(type => TYPES.includes(type))
    && new Set(types).size === types.length;
}

// In the order of the list, without anything unknown.
function pickedTypes(types) {
  return TYPES.filter(type => Array.isArray(types) && types.includes(type));
}

function validState(record) {
  if (!isObject(record) || record.version !== VERSION || !isCount(record.round) || !isCount(record.nextId) || record.nextId < 1
    || !isObject(record.settings) || typeof record.settings.lang !== 'string'
    || !Object.hasOwn(MESSAGES, record.settings.lang)
    || !isObject(record.drafts) || !Object.values(record.drafts).every(isObject)) return false;

  if (!validList(record.brands, brand => fieldsAreStrings(brand, ['name', 'city', 'email'])
    && validTypes(brand.types) && (brand.plan === null || PLANS.includes(brand.plan))
    && validProfile(brand))) return false;
  if (!validList(record.influencers, influencer => fieldsAreStrings(influencer, ['name', 'city', 'email'])
    && validTypes(influencer.types)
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
    && PLATFORMS.includes(ann.platform) && validTypes(ann.types) && PHOTOS.includes(ann.photo)
    && isCount(ann.min) && Number.isFinite(ann.budget) && typeof ann.closed === 'boolean'
    && (ann.deadlineIn === undefined
      ? parseDate(ann.deadline) !== null && Number.isFinite(ann.createdAt)
      : Number.isInteger(ann.deadlineIn) && isCount(ann.createdAgo)))) return false;

  const announcements = new Set(record.announcements.map(ann => ann.id));
  const pairs = new Set();
  const apps = new Map();
  // Keep older records that lost the announcement used by the shared sample.
  return SAMPLE.announcements.every(ann => ann.id === SHARED_APPLICATION.annId || announcements.has(ann.id))
    && validList(record.applications, app => {
      const pair = JSON.stringify([app.annId, app.infId]);
      if (pairs.has(pair)) return false;
      pairs.add(pair);
      apps.set(app.id, app.status);
      return (announcements.has(app.annId) || app.annId === SHARED_APPLICATION.annId) && influencers.has(app.infId)
        && STATUS_ORDER.includes(app.status) && isCopy(app.note) && typeof app.seenByBrand === 'boolean'
        && (app.seenByInfluencer === undefined || typeof app.seenByInfluencer === 'boolean')
        && (app.ago === undefined ? Number.isFinite(app.createdAt) : isCount(app.ago));
    })
    && validList(record.chats, chat => apps.has(chat.id) && validTime(chat.createdAt)
      && validList(chat.messages, validMessage) && isObject(chat.read)
      && CHAT_ROLES.every(role => isCount(chat.read[role]) && chat.read[role] <= chat.messages.length))
    && [...apps].every(([id, status]) => status !== 'accepted' || record.chats.some(chat => chat.id === id))
    && Object.entries(record.drafts).every(([key, draft]) => !key.startsWith('chat:')
      || (typeof draft.text === 'string' && [...draft.text].length <= MAX_MESSAGE_CHARS));
}

function loadRecord(raw) {
  let record;
  try {
    record = JSON.parse(raw);
    if (isObject(record)) {
      record.round ??= 0;
      // Records saved before own accounts were kept: the open account is the own one.
      if (record.ownBrandId === undefined) record.ownBrandId = record.brandId;
      if (record.ownInfluencerId === undefined) record.ownInfluencerId = record.influencerId;
    }
    if (validState(record)) return record;
  } catch { /* Invalid record. */ }
  const lang = record?.settings?.lang;
  return freshState(typeof lang === 'string' && Object.hasOwn(MESSAGES, lang) ? lang : oldLang());
}

// The language picked in the old version, as long as this one has saved nothing.
function oldLang() {
  for (const key of OLD_STORAGE_KEYS) {
    try {
      const lang = JSON.parse(storage?.getItem(key) ?? 'null')?.settings?.lang;
      if (typeof lang === 'string' && Object.hasOwn(MESSAGES, lang)) return lang;
    } catch { /* Try the next older record. */ }
  }
  return undefined;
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
  memoryOnly = !storage;
  if (!state.sharedChatSeeded) update(() => {
    if (state.sharedChatSeeded) return false;
    const app = SHARED_APPLICATION;
    state.sharedChatSeeded = true;
    const ann = search(state.announcements, app.annId);
    if (ann?.brandId !== SAMPLE.sampleBrandAccount
      || state.applications.some(item => item.id === app.id || (item.annId === app.annId && item.infId === app.infId))) return;
    // Older records ask for more followers than the accepted sample has. A changed limit stays.
    if (ann.min === 25000) ann.min = SAMPLE.announcements.find(item => item.id === ann.id).min;
    state.applications.push(copy(app));
    state.chats.push(...sampleChats([app]));
  });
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

function update(mutate, { requireSave = false } = {}) {
  const refreshed = refresh();
  if (requireSave && !storage && !memoryOnly) return null;
  const before = requireSave ? copy(state) : null;
  const result = mutate();
  if (result !== false) {
    if (storage) {
      try {
        const raw = JSON.stringify(state);
        storage.setItem(STORAGE_KEY, raw);
        lastRecord = raw;
      } catch {
        if (requireSave) {
          state = before;
          if (refreshed) notify(true);
          return null;
        }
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
    other: [...new Set((Array.isArray(other) ? other : []).map(value => otherProfileLink(value).url).filter(Boolean))]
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
  const { name, types, city, email } = input;
  const details = { name, types: pickedTypes(types), city, email };
  if (!details.types.length || !fieldsAreStrings(details, ['name', 'city', 'email'])
    || hasContact(name) || hasContact(city)) return null;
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
  const details = { name, city, email, types: pickedTypes(types) };
  if (!details.types.length || !fieldsAreStrings(details, ['name', 'city', 'email']) || !isObject(followers)
    || hasContact(name) || hasContact(city)) return null;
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
  const { id, brandId, photo, types, platform, min, budget, title, desc } = ann;
  return {
    id, brand: brandById(brandId), photo, types: [...types], platform, min, budget,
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
    && (!type || ann.types.includes(type)) && (!platform || ann.platform === platform)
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

export function addAnnouncement({ types, platform, min, title, desc, photo, budget, deadline }) {
  return update(() => {
    const picked = pickedTypes(types);
    if (!hasMembership() || !picked.length || !PLATFORMS.includes(platform) || !PHOTOS.includes(photo)
      || !isCount(min) || !Number.isFinite(budget) || typeof title !== 'string' || typeof desc !== 'string'
      || hasContact(title) || hasContact(desc) || !parseDate(deadline)) return false;
    const id = newId('ann', state.announcements);
    state.announcements.unshift({
      id, brandId: state.brandId, types: picked, platform, min, title, desc, photo, budget, deadline,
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
    if (hasContact(note)) {
      reason = 'contact';
      return false;
    }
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
  return withChatWrite(async () => {
    let attachments = [];
    const withdrawn = update(() => {
      const index = state.applications.findIndex(app =>
        app.id === appId && app.infId === state.influencerId && app.status === 'pending');
      if (index === -1) return false;
      const chat = search(state.chats, appId);
      attachments = chat?.messages.flatMap(message => message.files.map(file => file.id)) ?? [];
      state.chats = state.chats.filter(item => item.id !== appId);
      for (const role of CHAT_ROLES) delete state.drafts[chatDraftKey(role, appId)];
      state.applications.splice(index, 1);
      return true;
    });
    if (withdrawn && attachments.length) await removeFiles(attachments);
    return withdrawn;
  });
}

// from: when given, the status changes only if this is still the current one.
export function setStatus(appId, status, from) {
  return update(() => {
    const app = search(state.applications, appId);
    if (from !== undefined && app?.status !== from) return false;
    if (!app || !ownedAnnouncement(app.annId) || !STATUS_ORDER.includes(status) || app.status === status) return false;
    app.status = status;
    if (status === 'accepted' && !search(state.chats, appId)) {
      state.chats.push(newChat(appId, +clock()));
    }
    app.seenByBrand = true;
    app.seenByInfluencer = status === 'pending';
    return true;
  });
}

export function myApplications() {
  const today = offsetDate(clock(), 0);
  return state.applications.filter(app => app.infId === state.influencerId && search(state.announcements, app.annId))
    .map(app => ({
      id: app.id, announcement: announcementItem(search(state.announcements, app.annId), today),
      note: copy(app.note), status: app.status, date: applicationDate(app, today),
      seenByInfluencer: app.seenByInfluencer ?? app.status === 'pending',
      hasChat: Boolean(search(state.chats, app.id)),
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
    app.infId === influencerId && app.status !== 'pending' && !app.seenByInfluencer && search(state.announcements, app.annId));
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

function openAccount(role) {
  return role === 'brand' ? state.brandId : state.influencerId;
}

function chatFor(role, appId, account = openAccount(role)) {
  const app = search(state.applications, appId);
  if (!app || app.status === 'pending') return null;
  const ann = search(state.announcements, app.annId);
  if (!ann || !CHAT_ROLES.includes(role) || (role === 'brand' ? ann.brandId : app.infId) !== account) return null;
  const chat = search(state.chats, appId);
  return chat ? { chat, app, ann } : null;
}

function unreadMessages(chat, role) {
  return chat.messages.slice(chat.read[role]).filter(message => message.from !== role).length;
}

export function getChat(role, id) {
  const found = chatFor(role, id);
  if (!found) return null;
  const { chat, app, ann } = found;
  return {
    ...copy(chat),
    active: app.status === 'accepted',
    person: role === 'brand' ? influencerById(app.infId) : brandById(ann.brandId),
    announcement: { id: ann.id, title: copy(ann.title) },
    unread: unreadMessages(chat, role),
  };
}

export function hasChat(role, id) {
  return Boolean(chatFor(role, id));
}

export function listChats(role) {
  return state.chats.map(chat => getChat(role, chat.id)).filter(Boolean)
    .sort((a, b) => (b.messages.at(-1)?.at ?? b.createdAt) - (a.messages.at(-1)?.at ?? a.createdAt));
}

export function unseenMessages(role, account) {
  return state.chats.reduce((count, { id }) => {
    const found = chatFor(role, id, account);
    return count + (found ? unreadMessages(found.chat, role) : 0);
  }, 0);
}

// Whether something can still be sent, no matter which account is open.
export function isChatOpen(id) {
  const app = search(state.applications, id);
  return app?.status === 'accepted' && Boolean(search(state.announcements, app.annId) && search(state.chats, id));
}

// Changes when the demo starts over, in this window or another one.
export function demoRound() {
  return state.round;
}

function chatDraftKey(role, id) {
  return `chat:${role}:${id}`;
}

export function getChatDraft(role, id) {
  return getDraft(chatDraftKey(role, id))?.text ?? '';
}

export function setChatDraft(role, id, text) {
  const key = chatDraftKey(role, id);
  return update(() => {
    if (!chatFor(role, id) || state.drafts[key]?.text === text || (!text && !state.drafts[key])) return false;
    if (text) state.drafts[key] = { text };
    else delete state.drafts[key];
    return true;
  }, { requireSave: true });
}

export function markChatRead(role, id, through) {
  return withChatWrite(() => update(() => {
    const found = chatFor(role, id);
    if (!found || through > found.chat.messages.length || through <= found.chat.read[role]) return false;
    found.chat.read[role] = through;
    return true;
  }, { requireSave: true }));
}

// Goes on when the visitor leaves the conversation or opens another account. Nothing is written when the
// application is withdrawn or declined meanwhile, or when the demo starts over.
export async function sendChat(role, id, draft, blobs) {
  const text = draft.trim();
  if (hasContact(draft)) return 'err.contact';
  if (!validMessageText(draft)) return 'err.long';
  if (!text && !blobs.length) return null;
  if (blobs.length > MAX_FILES) return 'chat.tooMany';
  for (const file of blobs) {
    if (hasContactInFileName(file.name)) return 'chat.fileName';
    if (!file.size) return 'chat.emptyFile';
    if (file.size > MAX_FILE_BYTES) return 'chat.tooBig';
  }
  if (!chatFor(role, id)) return 'chat.readOnly';
  const { round } = state;
  const canSend = () => state.round === round && isChatOpen(id);

  const send = async () => {
    sync();
    if (!canSend()) return 'chat.readOnly';
    const messageId = globalThis.crypto?.randomUUID?.() ?? `message-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const files = blobs.map((file, i) => ({
      id: `${messageId}-${i}`, name: file.name, type: file.type, size: file.size,
    }));
    const ids = files.map(file => file.id);
    if (!files.every(validFile)) return 'chat.fileFailed';
    if (ids.length) await saveFiles(blobs.map((file, i) => [ids[i], file]));
    const saved = update(() => {
      if (!canSend()) return false;
      search(state.chats, id).messages.push({ id: messageId, from: role, at: +clock(), text, files });
      const key = chatDraftKey(role, id);
      const savedDraft = state.drafts[key];
      if (draft && savedDraft?.text.startsWith(draft)) {
        const rest = savedDraft.text.slice(draft.length);
        if (rest) savedDraft.text = rest;
        else delete state.drafts[key];
      }
      return true;
    }, { requireSave: true });
    if (saved === true) return null;
    if (ids.length) await removeFiles(ids);
    return saved === false ? 'chat.readOnly' : 'err.notSaved';
  };

  try {
    return await withChatWrite(send);
  } catch (error) {
    return error?.name === 'QuotaExceededError' ? 'chat.fileQuota' : 'chat.fileFailed';
  }
}

// The record always starts over. The answer is whether the sent files could be deleted as well.
export function restart() {
  return withChatWrite(async () => {
    update(() => { state = { ...freshState(state.settings.lang), round: state.round + 1 }; });
    if (!windowSource || !globalThis.indexedDB) return true;
    try {
      await clearFiles();
      return true;
    } catch {
      // Without file storage, or when it refuses: the caller tells the visitor.
      return false;
    }
  });
}
