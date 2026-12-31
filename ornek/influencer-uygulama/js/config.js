export const APP_NAME = 'Briefina';
export const CURRENCY = 'EUR';
export const TYPES = ['beauty', 'fashion', 'food', 'travel', 'fitness', 'tech', 'home', 'family'];
export const PLATFORMS = ['instagram', 'tiktok', 'youtube'];
// What a brand gives in return: money, something else, or both.
export const GIVES = ['money', 'products', 'meal', 'stay', 'other'];
export const PHOTOS = [
  'bag', 'blocks', 'bread', 'coffee', 'cream', 'espresso', 'headphones', 'hotelroom', 'kettlebell',
  'pasta', 'perfume', 'pool', 'shirts', 'shoe', 'skincare', 'suitcase', 'table', 'vase',
];

const messages = {};
import en from '../lang/en.js'; messages.en = en;
import fr from '../lang/fr.js'; messages.fr = fr;
import tr from '../lang/tr.js'; messages.tr = tr;
export const MESSAGES = Object.freeze(messages);

// Where each side finds its own profile.
export const OWN_PAGE = { brand: '/brand/account', influencer: '/influencer/profile' };
