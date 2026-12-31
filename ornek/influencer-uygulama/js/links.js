import { hasContact } from './contact.js';

// Reads what somebody typed as a link. Every address that reaches an href is rebuilt here.

export const MAX_OTHER_LINKS = 5;
const MAX_LENGTH = 300;

const PROFILES = {
  instagram: {
    domain: 'instagram.com',
    name: /^[a-z0-9._]{1,30}$/i,
    reserved: ['p', 'reel', 'reels', 'explore', 'stories', 'tv', 'accounts', 'direct'],
  },
  tiktok: {
    domain: 'tiktok.com',
    name: /^[a-z0-9._]{2,24}$/i,
    reserved: ['t', 'tag', 'music', 'video', 'discover', 'foryou', 'search', 'live', 'explore'],
  },
  youtube: {
    domain: 'youtube.com',
    name: /^[\p{L}\p{M}\p{N}._·-]{3,30}$/u,
    reserved: ['watch', 'shorts', 'playlist', 'results', 'feed', 'embed', 'live', 'hashtag', 'channel', 'c', 'user'],
  },
};

const YOUTUBE_PATHS = ['channel', 'c', 'user'];
// Pages of one channel: the address bar adds them after the channel.
const YOUTUBE_TABS = ['featured', 'videos', 'shorts', 'streams', 'playlists', 'about'];

// Returns null when the address cannot be read or carries a login or a port.
function parseUrl(text) {
  try {
    const url = new URL(text);
    return url.username || url.password || url.port ? null : url;
  } catch {
    return null;
  }
}

function decode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return '';
  }
}

function validName(platform, name) {
  return PROFILES[platform].name.test(name)
    && !name.startsWith('.') && !name.endsWith('.')
    && (platform !== 'instagram' || !name.includes('..'));
}

// The one way each profile is written: { url } or { error }.
export function profileLink(platform, value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) return { error: 'err.required' };
  const notHere = { error: 'err.linkSite' };
  const noProfile = { error: 'err.linkProfile' };
  if (text.length > MAX_LENGTH) return noProfile;
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(text)?.[1].toLowerCase();
  if (scheme && scheme !== 'http' && scheme !== 'https') return notHere;
  if (/\s/.test(text)) return noProfile;

  const home = `https://www.${PROFILES[platform].domain}/`;
  const at = platform === 'instagram' ? '' : '@';
  // "m.yilmaz" is a name: "m." or "www." alone makes an address only in front of a known domain.
  const prefixed = /^(?:www|m)\.(.+)$/i.exec(text)?.[1].toLowerCase();
  const isAddress = !text.startsWith('@') && (Boolean(scheme) || /[/?#]|\.(com|net|org)$/i.test(text)
    || NAMES.some(([, ...domains]) => domains.includes(prefixed)));
  if (!isAddress) {
    const name = text.replace(/^@/, '');
    // Instagram writes its own pages like profiles, without "@".
    const taken = platform === 'instagram' && PROFILES.instagram.reserved.includes(name.toLowerCase());
    return !taken && validName(platform, name) ? { url: `${home}${at}${name}` } : noProfile;
  }

  const url = parseUrl(scheme ? text : `https://${text}`);
  const { domain, reserved } = PROFILES[platform];
  if (!url) return notHere;
  if (![domain, `www.${domain}`, `m.${domain}`].includes(url.hostname)) {
    // Short links of the same platform carry no profile name.
    return url.hostname.endsWith(`.${domain}`) || (platform === 'youtube' && url.hostname === 'youtu.be')
      ? noProfile
      : notHere;
  }
  const parts = url.pathname.split('/').filter(Boolean).map(decode);
  // Instagram's "share profile" adds profilecard, a YouTube channel address may end with a tab.
  if (platform === 'instagram' && parts.length === 2 && parts[1] === 'profilecard') parts.pop();
  if (platform === 'youtube' && parts.length > 1 && YOUTUBE_TABS.includes(parts.at(-1))
    && parts.length === (YOUTUBE_PATHS.includes(parts[0]) ? 3 : 2)) parts.pop();

  if (platform === 'youtube' && YOUTUBE_PATHS.includes(parts[0])) {
    const id = parts[1] ?? '';
    return parts.length === 2 && /^[\p{L}\p{M}\p{N}._·-]{1,100}$/u.test(id) && !/^\.+$/.test(id)
      ? { url: `${home}${parts[0]}/${id}` }
      : noProfile;
  }
  if (parts.length !== 1) return noProfile;
  const hasAt = parts[0].startsWith('@');
  const name = hasAt ? parts[0].slice(1) : parts[0];
  if ((hasAt && platform === 'instagram') || (!hasAt && reserved.includes(name.toLowerCase()))
    || !validName(platform, name)) return noProfile;
  return { url: `${home}${at}${name}` };
}

// "zz_fake" of a saved address. A channel number is no name.
export function profileName(url) {
  return url.includes('/channel/') ? '' : url.slice(url.lastIndexOf('/') + 1).replace(/^@/, '');
}

// Any other site: a full https address, the scheme may be left out. { url } or { error }.
export function webLink(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) return { error: 'err.required' };
  const bad = { error: 'err.web' };
  const hasScheme = /^https:\/\//i.test(text);
  // A colon before the first slash is another scheme, a login or a port.
  if (text.length > MAX_LENGTH || /\s|\\/.test(text) || (!hasScheme && /^[^/?#]*:/.test(text))) return bad;
  const url = parseUrl(hasScheme ? text : `https://${text}`);
  if (!url || !/\.(\p{L}{2,}|xn--[a-z0-9-]+)$/iu.test(url.hostname) || url.href.length > MAX_LENGTH) return bad;
  return { url: url.href };
}

// Known sites number their profiles themselves: profile.php?id=100012345678901, /in/lina-morvane-123456789.
// Such a number is left out before looking for a phone number, unless it starts like one ("0" or "+")
// or stands next to more numbers.
function withoutProfileIds(address) {
  const [, path, rest] = /^([^?#]*)(.*)$/s.exec(address);
  const parts = path.split('/');
  const isNumber = (part) => /^[\d\s.()+-]+$/.test(part ?? '');
  return parts.map((part, i) => {
    if (/^@?[1-9]\d*$/.test(part)) return isNumber(parts[i - 1]) || isNumber(parts[i + 1]) ? part : '';
    return part.replace(/(?<=\p{L}[\p{L}\p{M}\p{N}]*)-[1-9]\d*$/u, '');
  }).join('/') + rest.replace(/([?&]id=)[1-9]\d*(?=[&#]|$)/, '$1');
}

export function otherProfileLink(value) {
  const result = webLink(value);
  if (result.error && /^https:\/\/[^/?#]*:[^/?#]*@/i.test(value)) return result;
  if (result.error) return hasContact(value) ? { error: 'err.contact' } : result;
  // Both what was typed and what is saved; "%E2%80%93" is a dash and no number.
  const seen = [value.trim(), result.url].map(text => text.replace(/(?:%[\da-f]{2})+/gi, code => decode(code) || code));
  const known = knownSite(result.url);
  return seen.some(text => hasContact(known ? withoutProfileIds(text) : text)) ? { error: 'err.contact' } : result;
}

// Whether a saved address is still written the way webLink writes it.
export function isWebLink(url) {
  return webLink(url).url === url;
}

const NAMES = [
  ['Facebook', 'facebook.com', 'fb.com', 'fb.me'],
  ['X', 'x.com', 'twitter.com'],
  ['Snapchat', 'snapchat.com'],
  ['Pinterest', 'pinterest.com', 'pinterest.fr', 'pin.it'],
  ['LinkedIn', 'linkedin.com', 'lnkd.in'],
  ['Threads', 'threads.net', 'threads.com'],
  ['Twitch', 'twitch.tv'],
  ['Instagram', 'instagram.com'],
  ['TikTok', 'tiktok.com'],
  ['YouTube', 'youtube.com', 'youtu.be'],
];

function hostOf(url) {
  return new URL(url).hostname.replace(/^(www|m)\./, '');
}

function knownSite(url) {
  const host = hostOf(url);
  return NAMES.find(([, ...domains]) => domains.some(domain => host === domain || host.endsWith(`.${domain}`)));
}

export function linkName(url) {
  return knownSite(url)?.[0] ?? hostOf(url);
}
