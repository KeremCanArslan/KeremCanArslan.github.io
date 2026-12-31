import { hasContact } from './contact.js';
import { parseNumber } from './i18n.js';

function lengthError(value, minimum, maximum, shortError) {
  if (hasContact(value)) return 'err.contact';
  const length = typeof value === 'string' ? [...value.trim()].length : 0;
  if (length === 0) return 'err.required';
  if (length < minimum) return shortError;
  return length > maximum ? 'err.long' : null;
}

export function name(value) {
  return lengthError(value, 2, 60, 'err.name');
}

export function city(value) {
  return lengthError(value, 2, 60, 'err.name');
}

export function email(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) return 'err.required';
  const [local, host, extra] = text.split('@');
  if (extra !== undefined || !host || !/^[^\s@.(),:;<>\[\]"\\]+(?:\.[^\s@.(),:;<>\[\]"\\]+)*$/.test(local)) {
    return 'err.email';
  }
  const labels = host.split('.');
  const label = /^[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]*[\p{L}\p{M}\p{N}])?$/u;
  return labels.length > 1 && labels.every(part => label.test(part)) ? null : 'err.email';
}

export function title(value) {
  return lengthError(value, 2, 70, 'err.name');
}

export function desc(value) {
  return lengthError(value, 10, 400, 'err.desc');
}

export function note(value) {
  return lengthError(value, 10, 400, 'err.desc');
}

export function budget(value) {
  const amount = typeof value === 'number' ? value : parseNumber(value);
  if (amount === 0) return 'err.budgetZero';
  return amount >= 1 && amount <= 1000000 ? null : 'err.budget';
}

export function perk(value) {
  return lengthError(value, 2, 100, 'err.name');
}

export function postText(value) {
  return value.trim() ? lengthError(value, 1, 200) : null;
}

export function followers(value) {
  const amount = typeof value === 'number' ? value : parseNumber(value);
  if (!Number.isInteger(amount) || amount < 0) return 'err.followers';
  return amount <= 500000000 ? null : 'err.followersMax';
}

export function deadline(value, today = new Date()) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'err.date';
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(`${value}T00:00:00`);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return 'err.date';

  const current = new Date(today);
  current.setHours(0, 0, 0, 0);
  if (!(date > current)) return 'err.date';
  const limit = new Date(current);
  limit.setFullYear(limit.getFullYear() + 1);
  if (limit.getMonth() !== current.getMonth()) limit.setDate(0);
  limit.setHours(0, 0, 0, 0);
  return date <= limit ? null : 'err.dateFar';
}
