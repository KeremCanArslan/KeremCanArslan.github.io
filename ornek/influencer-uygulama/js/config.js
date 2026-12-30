export const APP_NAME = 'Briefina';
export const CURRENCY = 'EUR';
export const TYPES = ['beauty', 'fashion', 'food', 'travel', 'fitness', 'tech', 'home', 'family'];
export const PLATFORMS = ['instagram', 'tiktok', 'youtube'];
export const PHOTOS = [
  'bag', 'blocks', 'bread', 'coffee', 'cream', 'espresso', 'headphones', 'kettlebell',
  'pasta', 'perfume', 'shirts', 'shoe', 'skincare', 'suitcase', 'vase',
];

const messages = {};
import en from '../lang/en.js'; messages.en = en;
import fr from '../lang/fr.js'; messages.fr = fr;
import tr from '../lang/tr.js'; messages.tr = tr;
export const MESSAGES = Object.freeze(messages);
