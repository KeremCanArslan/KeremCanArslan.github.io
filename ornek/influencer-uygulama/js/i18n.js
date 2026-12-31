import { CURRENCY, MESSAGES } from './config.js';
import { cityNames, getSettings } from './store.js';

export const LANGS = Object.keys(MESSAGES);

export function langName(lang) {
  return MESSAGES[lang]['lang.name'];
}

function lookup(key, lang) {
  return Object.hasOwn(MESSAGES[lang], key) ? MESSAGES[lang][key] : undefined;
}

function interpolate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (token, name) =>
    Object.hasOwn(vars, name) ? String(vars[name]) : token);
}

export function t(key, vars = {}) {
  const { lang } = getSettings();
  return interpolate(lookup(key, lang) ?? lookup(key, 'en') ?? key, vars);
}

export function tn(key, n, vars = {}) {
  const { lang } = getSettings();
  const zeroKey = `${key}.zero`;
  const form = new Intl.PluralRules(lang).select(n) === 'one' ? 'one' : 'other';
  const plural = n === 0 && (lookup(zeroKey, lang) ?? lookup(zeroKey, 'en')) !== undefined
    ? zeroKey : `${key}.${form}`;
  return t(plural, { n, ...vars });
}

export function pick(value) {
  if (typeof value === 'string') return value;
  return value?.[getSettings().lang] ?? value?.en ?? '';
}

export function cityName(person) {
  return pick(cityNames(person));
}

function locale() {
  const { lang } = getSettings();
  return lang === 'en' ? 'en-GB' : lang;
}

export function money(n) {
  return new Intl.NumberFormat(locale(), {
    style: 'currency',
    currency: CURRENCY,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}

const followerUnits = {
  en: ['K', 'M'],
  fr: ['\u00a0k', '\u00a0M'],
  tr: [' bin', ' milyon'],
};

export function followers(n) {
  if (Math.abs(n) < 1000) return number(n);
  const millions = Math.round(Math.abs(n) / 100) >= 10000;
  const [small, large] = followerUnits[getSettings().lang] ?? followerUnits.en;
  const value = n / (millions ? 1000000 : 1000);
  return new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(value)
    + (millions ? large : small);
}

// Two different numbers must not look equal: 10,000 and 9,960 are both "10K" when shortened.
export function followersPair(a, b) {
  const short = [followers(a), followers(b)];
  return short[0] === short[1] ? [number(a), number(b)] : short;
}

export function number(n) {
  return new Intl.NumberFormat(locale()).format(n);
}

export function day(date) {
  const options = { day: 'numeric', month: 'short' };
  if (date.getFullYear() !== new Date().getFullYear()) options.year = 'numeric';
  return new Intl.DateTimeFormat(locale(), options).format(date);
}

// How long ago: hours on the first day, then days, then the date.
export function ago(value) {
  const format = new Intl.RelativeTimeFormat(locale(), {
    numeric: 'auto', style: getSettings().lang === 'en' ? 'narrow' : 'short', // short French is "il y a 2 h", narrow "-2 h"
  });
  const minutes = Math.max(0, Math.floor((Date.now() - value) / 60_000));
  if (minutes < 1) return format.format(0, 'second');
  if (minutes < 60) return format.format(-minutes, 'minute');
  if (minutes < 24 * 60) return format.format(-Math.floor(minutes / 60), 'hour');
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(value).setHours(0, 0, 0, 0)) / 86_400_000);
  return days < 7 ? format.format(-days, 'day') : day(new Date(value));
}

export function parseNumber(text) {
  if (typeof text !== 'string') return null;
  const input = text.trim();
  const scaled = /^(\d+)(?:[.,](\d+))?\s*(k|bin|m|milyon)$/i.exec(input);
  let value;
  if (scaled) {
    const places = /^(k|bin)$/i.test(scaled[3]) ? 3 : 6;
    const fraction = (scaled[2] ?? '').replace(/0+$/, '');
    if (fraction.length > places) return null;
    value = Number(scaled[1] + fraction.padEnd(places, '0'));
  } else if (/^\d+$/.test(input)) {
    value = Number(input);
  } else if (/^\d{1,3}(?:\.\d{3})+$|^\d{1,3}(?:,\d{3})+$|^\d{1,3}(?:[ \u00a0\u202f]\d{3})+$/.test(input)) {
    value = Number(input.replace(/[., \u00a0\u202f]/g, ''));
  }
  return Number.isSafeInteger(value) ? value : null;
}
