const LOCAL = String.raw`(?<![\p{L}\p{M}\p{N}_@.+-])[\p{L}\p{M}\p{N}_%+!-]+(?:\s*\.\s*[\p{L}\p{M}\p{N}_%+!-]+)*`;
const LABEL = String.raw`[\p{L}\p{M}\p{N}-]+`;
const END = String.raw`\p{L}[\p{L}\p{M}]+(?![\p{L}\p{M}\p{N}_-])`;
const WORD_DOT = String.raw`(?:\s+dot\s+|\s*(?:\(\s*dot\s*\)|\[\s*dot\s*\])\s*)`;
const DOT = String.raw`(?:\s*\.\s*|${WORD_DOT})`;
const ANY_DOT = String.raw`(?:\s*\.\s*|\s+(?:dot|point|nokta)\s+|\s*[(\[]\s*(?:dot|point|nokta)\s*[)\]]\s*)`;
const WRITTEN_AT = String.raw`\s*(?:\(\s*at\s*\)|\[\s*at\s*\])\s*`;
// "Follow me on Instagram @lina.morvane" is a name: next to a space, "@" needs an ending that exists.
// After a dot and a space, or "point", only the common ones count: "Thanks @lina. It works".
const COMMON_END = 'com|org|fr|tr';
// Not "studio" or "shop": names often end like that.
const KNOWN_END = `${COMMON_END}|net|de|uk|eu|io|co|info|biz|me|ch|be|es|it|nl|ru|xyz|online|example|test`;
const SURE_DOT = String.raw`(?:\.|\s+\.\s*|\s+dot\s+|\s*[(\[]\s*(?:dot|point|nokta)\s*[)\]]\s*)`;
const NO_LETTER = String.raw`(?![\p{L}\p{M}\p{N}_-])`;
const ADDRESS = new RegExp(String.raw`${LOCAL}(?:${WRITTEN_AT}${LABEL}(?:${DOT}${LABEL})*${DOT}${END}`
  + String.raw`|@${LABEL}(?:${ANY_DOT}${LABEL})*${ANY_DOT}${END}`
  + String.raw`|(?:\s+@\s*|@\s+)${LABEL}(?:${ANY_DOT}${LABEL})*(?:${SURE_DOT}(?:${KNOWN_END})|${ANY_DOT}(?:${COMMON_END})|\s+(?:point|nokta)\s+net)${NO_LETTER}`
  + String.raw`|\s+at\s+${LABEL}(?:${DOT}${LABEL})*${WORD_DOT}${END}`
  + String.raw`|\s*[(\[]?\s*\barobas(?:e|es)?\b\s*[)\]]?\s*${LABEL}(?:${ANY_DOT}${LABEL})*${ANY_DOT}${END})`, 'iu');
// A mail provider with its ending is enough, however the rest is written. "Orange", "free" and "outlook" are
// also plain words: they only count with the ending of their own addresses, and not in front of a size ("orange FR 38").
const HOST_DOT = String.raw`(?:${ANY_DOT}|[ \t]+)`;
const MAIL_HOST = new RegExp(String.raw`(?<![\p{L}\p{M}\p{N}])(?:`
  + String.raw`(?:gmail|googlemail|hotmail|yahoo|icloud|protonmail|yandex|gmx|aol|msn)${HOST_DOT}(?:com|fr|net)`
  + String.raw`|outlook${HOST_DOT}(?:com|fr)|laposte${HOST_DOT}net`
  + String.raw`|(?:orange|free|sfr|wanadoo)${HOST_DOT}fr(?!\s*\d)|orange${HOST_DOT}com)(?![\p{L}\p{M}\p{N}])`, 'iu');
// "line.me" is written without a space after the dot: "Drop me a line. Me too" is a sentence.
const CHAT_LINK = new RegExp(String.raw`(?<![\p{L}\p{N}_’'-])(?:(?:mailto|tel)\s*:|skype:(?=\S)|(?:viber|whatsapp|tg)\s*:\s*//`
  + String.raw`|(?:wa\s*\.\s*me|t\s*\.\s*me|api\s*\.\s*whatsapp\s*\.\s*com|chat\s*\.\s*whatsapp\s*\.\s*com`
  + String.raw`|wa\.link|telegram\.(?:me|dog)|(?:m|ig|line|viber)\.me|signal\.(?:me|group)|discord\.gg|discord(?:app)?\.com/invite)`
  + String.raw`(?![\p{L}\p{N}_-]|\.\w))`, 'iu');
// A handle behind the name of an app or a mail provider. "Free", "orange" and "sfr" are not here: MAIL_HOST
// stops their addresses.
const BEFORE_NAME = String.raw`(?<![\p{L}\p{M}\p{N}_])`;
const APP = 'whatsapp|telegram|signal|viber';
const PROVIDER = 'gmail|googlemail|hotmail|yahoo|icloud|protonmail|yandex|gmx|aol|msn|laposte|wanadoo';
const HANDLE = String.raw`[\p{L}\p{M}\p{N}_](?:[\p{L}\p{M}\p{N}_.-]*[\p{L}\p{M}\p{N}_])?`;
const NAMED_HANDLE = new RegExp(String.raw`${BEFORE_NAME}(?:(${APP})|${PROVIDER}|outlook)\s*[:=]\s*(@?${HANDLE})`, 'giu');
// From here down to FILE_ENDING: for texts, not for file names.
// A name still ends its line with only thanks or an emoji behind it.
const THANKS = String.raw`((?:[^\p{L}\p{N}\n]*(?:thanks|thank you|thx|please|merci|svp|s['’]il (?:te|vous) pla[iî]t`
  + String.raw`|teşekkürler|tesekkurler|lütfen|lutfen)(?![\p{L}\p{N}_]))*)`;
const LINE_END = String.raw`(?![\p{L}\p{N}_])${THANKS}(?![^\p{L}\p{N}\n]*[\p{L}\p{N}_])`;
// A word without a dot or a digit is a handle after ":" or "=" at the end of its line. "hayır" is none: handles
// have no such letters. Not "outlook": "Outlook: positive".
const WORD_HANDLE = new RegExp(String.raw`${BEFORE_NAME}(?:${APP}|${PROVIDER})\s*[:=]\s*([a-z]{5,})${LINE_END}`, 'giu');
// With nothing in between only a longer word that is not known, or an "@" name.
const BARE_HANDLE = new RegExp(String.raw`${BEFORE_NAME}(?:${APP}|gmail)(?:[ \t]+(?:is|est|ad[ıi]m|adres[iİ]m|hesab[ıi]m))?`
  + String.raw`[ \t]+(?:@(?=\p{L})${HANDLE}|([a-z]{7,}))${LINE_END}`, 'giu');
// Words that are no name, by their ending (English, French, Turkish typed without its letters) or listed. In
// doubt it is a word: stopping a work sentence is worse than missing a name.
const WORD_ENDING = new RegExp('(?:ing|ed|er|est|ly|ness|less|ful|ment|[ts]ion|ity|ive|ous|ism|ist|i[sz]e|ic|al|self|ward|load|out|'
  + '[ae]nt|[ae]nce|[ae]nte|s|x|z|el|if|euse|ette|eur|age|ee|ait|oir|ir|onne|ont|rai|eau|ue|ie|'
  + 'yor|l[ae]r[iu]?|l[iu]k|m[ae]k|m[iu]s|[dt][iu]k|[ae]c[ae]k|[dt][iu]r|[nlry]d[iu]|[ae]d[iu]|[aeiou]s[iu]|[aeiu]m[iu]|m[ae]m|'
  + 'm[ae]l[iu]|[mn][iu]z[aeiu]|[iu]n[aeiu]|ip|[iu]nc[ae]|[dlmry][ae]|y[iu]|[aeiu]n|[iu]m)$');
const KNOWN_WORDS = new Set(('email video group voice audio photo media today sorry maybe please account contact support website '
  + 'instead already tomorrow tonight through private privacy strength campaign perfect network update '
  + 'problem someone holiday weekend yesterday monday tuesday thursday saturday template platform connect '
  + 'confirm invite company product contract invoice instagram facebook youtube android desktop groupchat '
  + 'broadcast chatbot giveaway gratuit interdit bientot complet ensuite bonjour produit contrat dimanche '
  + 'accepte numaram gecerli engelli kullanici password discount screenshot delivery thumbnail storyboard '
  + 'marketplace restart preview publish history fashion million english annonce adresse cherche telefon '
  + 'birlikte yeterli kontrol seyahat catalog great hello salut yasak kapali degil pardon refuse beaucoup '
  + 'pourquoi withdraw withdrawn director creator sponsor').split(' '));

// After a dash or "is" the handle has to be written like one. Behind "mail" it needs a dot or an underscore,
// and a file name is none: "Mail: brief.pdf is attached".
const JOINT = String.raw`(?:[ \t]+\p{Pd}[ \t]+|[ \t]+(?:is|adres[iİ]m|hesab[ıi]m)(?:[ \t]*[:=][ \t]*|[ \t]+))`;
const JOINED_HANDLE = new RegExp(String.raw`${BEFORE_NAME}(?:${APP}|${PROVIDER})${JOINT}(${HANDLE})`, 'giu');
const MAIL_HANDLE = new RegExp(String.raw`${BEFORE_NAME}(?:(?:e-?)?mail|e-?posta)(?:\s*[:=]\s*|${JOINT})(${HANDLE})`, 'giu');
const FILE_ENDING = /\.(?:pdf|docx?|xlsx?|pptx?|txt|csv|zip|rar|jpe?g|png|gif|webp|heic|svg|psd|mp4|mov|avi|mkv|mp3|wav|m4a)$/i;
// A mail address without its ending: a name, "@", "(at)" or "arobase", and a known provider. "tag @gmail" is a
// mention, and with the plain word "at" the name has to look like one: "look at Gmail".
const ENDLESS_PROVIDER = String.raw`(?:${PROVIDER}|outlook)(?![\p{L}\p{M}\p{N}_-])`;
const SHORT_ADDRESS = new RegExp(String.raw`[\p{L}\p{M}\p{N}_](?:@[ \t]*|[ \t]+@[ \t]+|${WRITTEN_AT}`
  + String.raw`|\s*[(\[]?\s*\barobas(?:e|es)?\b\s*[)\]]?\s*)${ENDLESS_PROVIDER}`, 'iu');
const AT_ADDRESS = new RegExp(String.raw`(?<![\p{L}\p{M}\p{N}_.-])(${HANDLE})[ \t]+at[ \t]+${ENDLESS_PROVIDER}`, 'giu');

const NUMBER = /(?<![\p{L}\p{M}\p{N}_@])(?:\+[ ]*|\([ ]*)?\p{Nd}+(?:[ .()\p{Pd}]*\p{Nd}+)*\)?/gu;
// Any separator, line breaks too, but only for a number that starts like one: "0…" or "+…".
// Not inside another number: the "000" of "10 000" and the tail of "1,050".
const LOOSE_NUMBER = /(?<![\p{L}\p{M}\p{N}@]|\d[.,/_*:|\p{Pd}])(?!(?<=\d[ ])\d{3}(?!\d))(?:\+[ ]*\d|\(?0[ /_*:|]?\d)(?:[\s.()\p{Pd},/_*:|]{0,6}\d)*/gu;
// 202/555/0123 or 532,123,45,67.
const GROUPED_NUMBER = /(?<![\p{L}\p{M}\p{N}@]|\d[ .,/_*:|\p{Pd}])\d{3}(?:[ ]*[/_*:|][ ]*|[,\n])\d{3}(?:[ ]*[/_*:|][ ]*|[,\n])(?:\d{4}|\d{2}(?:[ ]*[/_*:|][ ]*|[,\n])\d{2})(?!\d|[ ]?[.,/_*:|\p{Pd}]\d)/gu;

// tel05321234567
const GLUED_NUMBER = /(?<=\p{L})0\d{9,10}(?!\d)/u;

const CURRENCY = 'USD|EUR|GBP|TRY|TL|CAD|CHF|euros?|dollars?|lira';
const COUNT = 'followers?|subscribers?|abonn[ée]s?|abone|takipçi(?:si|li)?|views?|vues?|görüntülenme|izlenme|impressions?|gösterim|likes?|beğeni';
const AMOUNT = /^\d{1,3}(?:([ ,.])\d{3})(?:\1\d{3})*(?:[.,]\d{1,2})?$/;
const METRIC = new RegExp(String.raw`^(?:${CURRENCY}|${COUNT}|mentions j’aime)(?!\p{L})`, 'iu');
const CURRENCY_BEFORE = new RegExp(String.raw`(?:[$€£₺]|\b(?:${CURRENCY}))[ ]*$`, 'iu');
const METRIC_BEFORE = new RegExp(String.raw`(?<![\p{L}\p{M}])(?:${COUNT})(?:[ ]*[:=][ ]*|[ ]+)$`, 'iu');

const TIME = /(?<![\p{L}\p{N}]|\d:)(?:[01]?\d|2[0-4])(?::[0-5]\d){1,2}(?::\d{2})?(?!\d|:\d)/gu;
const TIME_RANGE = /(?<![\p{L}\p{N}]|\d[ .\p{Pd}])(?:[01]?\d|2[0-4])\.[0-5]\d[ ]*\p{Pd}[ ]*(?:[01]?\d|2[0-4])\.[0-5]\d(?![ ]?[.\p{Pd}]?[ ]?\d)/gu;
const DATE = /(?<![\p{L}\p{N}])(?:(?:19|20)\d{2}([./-])(?:0?[1-9]|1[0-2])\1(?:0?[1-9]|[12]\d|3[01])|(?:0?[1-9]|[12]\d|3[01])([./-])(?:0?[1-9]|1[0-2])\2(?:(?:19|20)\d{2}|2[4-9](?![./-]\d|[ ]\d{2}(?![\d:]))))(?!\d)/gu;
const DAY_LIST = (() => {
  const dayMonth = String.raw`(?:0?[1-9]|[12]\d|3[01])[./](?:0?[1-9]|1[0-2])(?![\d./])`;
  return new RegExp(String.raw`(?<![\p{L}\p{N}]|\d[ ./\p{Pd}])${dayMonth}(?:[ ]*[,\p{Pd}\n][ ]*${dayMonth})+(?![ ]?[./\p{Pd}]?[ ]?\d)`, 'gu');
})();
const SIZE = /(?<![\p{L}\p{N}])\d{1,6}(?:[.,]\d+)?[ ]*[x×][ ]*\d{1,6}(?:[.,]\d+)?(?!\d)/giu;

// "10.000 - 20.000": two or more amounts. Without a dot or comma they need a unit next to them.
const START = String.raw`(?<!\p{N}|\p{N}[ .,/\p{Pd}])`;
const AMOUNT_END = String.raw`(?!\d|[ ]?[.,/\p{Pd}]?\d)`;
const BETWEEN = String.raw`[ ]*[\p{Pd}/][ ]*`;
const WRITTEN = String.raw`[1-9]\d{0,2}(?:[.,]\d{3})+(?:[.,]\d{1,2})?`;
const SPACED = String.raw`(?:[1-9]\d{0,2}(?:[ .,]\d{3})+|[1-9]\d{0,6})`;
const WRITTEN_RANGE = new RegExp(`${START}${WRITTEN}(?:${BETWEEN}${WRITTEN})+${AMOUNT_END}`, 'gu');
const SPACED_RANGE = new RegExp(`${START}${SPACED}(?:${BETWEEN}${SPACED})+${AMOUNT_END}`, 'gu');
const RANGE_UNIT = new RegExp(String.raw`^[ ]*(?:[$€£₺]|(?:\p{L}+[ ])?(?:${CURRENCY}|${COUNT})(?!\p{L}))`, 'iu');
const BUDGET_BEFORE = /(?<!\p{L})(?:budget|bütçe(?:miz|m)?)(?:[ ]*[:=][ ]*|[ ]+)$/iu;
// A number under its own name, with nothing but these words in between: "for the order call …" is a phone
// number. Turkish capitals write İ, which "i" does not match. More digits after it: not the whole number.
const NUMBER_NAME = String.raw`(?<![\p{L}\p{M}\p{N}_])(?:invoice|order|s[iİ]par[iİ]ş|fatura|facture|commande|tak[iİ]p|tracking|suivi|kargo|barkod|barcode|siret|kdv|verg[iİ]|tva|vat)(?![\p{L}\p{M}\p{N}_])`;
const NUMBER_LINK = String.raw`(?: *(?:no\.?|number|numara(?:s[ıi]|n[ıi]z)?|code|kodu?|id|is|n°|#|:)){0,4} *`;
const NUMBER_END = String.raw`(?![\p{L}\p{M}\p{N}_]|[\s.()\p{Pd}/_*:|]*\p{Nd})`;
const REFERENCE_NUMBER = new RegExp(String.raw`${NUMBER_NAME}${NUMBER_LINK}([1-9]\d{8,14})${NUMBER_END}`, 'giu');
// SIRET and French VAT numbers are written in groups of their own.
const FRENCH_NUMBER = new RegExp(String.raw`(?<![\p{L}\p{M}\p{N}_])(?:siret${NUMBER_LINK}[1-9]\d{2} \d{3} \d{3} \d{5}`
  + String.raw`|(?:tva|vat)${NUMBER_LINK}FR ?\d{2} ?\d{3} ?\d{3} ?\d{3})${NUMBER_END}`, 'giu');
// Written like a mobile number, with or without the country code.
const PHONE_SHAPE = /^(?:905|33[67]|5\d{9}$|[67]\d{8}$)/;
const FULL_PHONE = /^(?:905\d{9}|33[67]\d{8})$/;
// Two counts after "story views", three after "views" alone: two could be a phone number cut in half.
const STORY_COUNTS = /(?<![\p{L}\p{M}\p{N}_])(story +)?views(?: +are)?(?: *[:#] *| +)[1-9]\d{3,7}(?!\p{N})(?: +[1-9]\d{3,7}(?!\p{N}))+/giu;

// Numbers written in words, looked up without their accents: "bes yuz otuz iki". No "bin", "mille" or
// "thousand": prices and years stop there.
const NUMBER_WORDS = new Map(Object.entries({
  zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12,
  treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50,
  soixante: 60,
  sifir: 0, bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, yirmi: 20, otuz: 30,
  kirk: 40, elli: 50, altmis: 60, yetmis: 70, seksen: 80, doksan: 90, yuz: 100,
}));
const REPEATS = new Map([['double', 2], ['triple', 3]]);
// "on" is ten only in Turkish: "on one page" is English.
const AFTER_ON = /^(?:bir|iki|uc|dort|bes|alti|yedi|sekiz|dokuz|yuz|on|yirmi|otuz|kirk|elli|altmis|yetmis|seksen|doksan|sifir)$/;
const FRENCH_TEENS = /^(?:dix|onze|douze|treize|quatorze|quinze|seize)$/;
const RUN_GAP = /^[\s,.\p{Pd}]+$/u;
// A comma, a dot or a new line ends a number: "thirty, four" is not 34.
const WORD_GAP = /^(?:[^\S\n]|\p{Pd})+$/u;

const REMOVED = '#';

function hasUnit(before, after) {
  return METRIC.test(after.trimStart()) || /^[ ]*[$€£₺]/.test(after) || CURRENCY_BEFORE.test(before) || METRIC_BEFORE.test(before);
}

function groupsOf(number) {
  return number.match(/\p{Nd}+/gu);
}

// 36-38-40-42-44 are sizes, 300 - 500 - 1000 are prices.
function isPlainList(groups) {
  if (groups.length < 3 || groups[0].startsWith('0')) return false;
  return groups.every(group => group.length === 2)
    || groups.every((group, i) => group.length > 2 && Number(group) % 50 === 0 && (!i || Number(group) > Number(groups[i - 1])));
}

function cleaned(value) {
  return value.normalize('NFKC').replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')
    .replace(/([0-9])\ufe0f?\u20e3/g, '$1')
    .replace(/%(?:40|2e|3a|2b|20)/gi, code => decodeURIComponent(code));
}

function fold(word) {
  return word.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
}

// The number two words make together: 30 4, "beş yüz", "quatre-vingt-dix". Nothing when they are two numbers.
function joined(last, lastWord, value, word) {
  if (value === 100) return last > 0 && last < 10 ? last * 100 : undefined;
  if (lastWord === 'quatre' && value === 20) return 80;
  if (value > 0 && value < 100 && last >= 100 && last % 100 === 0) return last + value;
  if (value > 0 && value < 10 && last % 10 === 0 && last % 100) return last + value;
  if (FRENCH_TEENS.test(word) && (last % 100 === 60 || last % 100 === 80)) return last + value;
  return undefined;
}

// Two or more number words in a row become digits: "zero six twelve" is "0 6 12".
function spelledOut(text) {
  const runs = [];
  let run;
  for (const { 0: typed, index } of text.matchAll(/\p{L}+/gu)) {
    const word = fold(typed);
    const value = NUMBER_WORDS.get(word);
    const times = REPEATS.get(word);
    const end = index + typed.length;
    const gap = run && text.slice(run.end, index);
    if (run && (!RUN_GAP.test(gap) || (run.word === 'on' && run.words === 1 && !AFTER_ON.test(word)))) run = undefined;
    if (value === undefined && !times) {
      // "vingt et un", "soixante et onze"
      if (run && word === 'et' && run.last >= 20) run.end = end;
      else run = undefined;
      continue;
    }
    if (!run) runs.push(run = { from: index, groups: [], words: 0 });
    if (times) run.times = times;
    else if (run.times) {
      run.groups.push(String(value).repeat(run.times));
      run.times = run.last = 0;
    } else {
      const sum = run.last !== undefined && WORD_GAP.test(gap) ? joined(run.last, run.word, value, word) : undefined;
      if (sum === undefined) run.groups.push(value);
      else run.groups[run.groups.length - 1] = sum;
      run.last = sum ?? value;
    }
    run.word = word;
    run.words++;
    run.end = run.to = end;
  }
  let result = '';
  let done = 0;
  for (const { from, to, groups, words } of runs) {
    if (words < 2) continue;
    result += text.slice(done, from) + groups.join(' ');
    done = to;
  }
  return result + text.slice(done);
}

function isWord(name) {
  const word = name.toLowerCase();
  return WORD_ENDING.test(word) || KNOWN_WORDS.has(word);
}

// Written like a handle: not a count ("2k") and not a short word ("e.g").
function isHandle(name) {
  return name.length >= 5 && /^\p{L}/u.test(name) && /[._\p{N}]/u.test(name);
}

function hasAddress(text) {
  if (ADDRESS.test(text) || MAIL_HOST.test(text) || CHAT_LINK.test(text)) return true;
  for (const [, app, name] of text.matchAll(NAMED_HANDLE)) {
    // A count is no handle: "Outlook: 2k followers".
    if (isHandle(name.replace(/^@/, '')) || (app && name.startsWith('@'))) return true;
  }
  return false;
}

// Handles written less clearly.
function hasLooseHandle(text) {
  if (SHORT_ADDRESS.test(text)) return true;
  for (const [, name] of text.matchAll(AT_ADDRESS)) {
    if (/\p{L}/u.test(name) && (/[._\p{N}]/u.test(name) || (/^[a-z]{7,}$/i.test(name) && !isWord(name)))) return true;
  }
  // With thanks behind it, a known word is still a word: "WhatsApp: stickers please".
  for (const [, name, thanks] of text.matchAll(WORD_HANDLE)) if (!thanks || !isWord(name)) return true;
  for (const [, name] of text.matchAll(BARE_HANDLE)) if (!name || !isWord(name)) return true;
  for (const [, name] of text.matchAll(JOINED_HANDLE)) if (isHandle(name)) return true;
  for (const [, name] of text.matchAll(MAIL_HANDLE)) {
    if (/[._]/.test(name) && isHandle(name) && !FILE_ENDING.test(name)) return true;
  }
  return false;
}

// Contact details in visible free text. Dates, times, dimensions, ranges and labelled counts are removed
// before looking at number groups so they also work next to an actual phone number.
function findContact(text) {
  if (hasAddress(text) || hasLooseHandle(text)) return true;

  const typed = text.replace(/\r\n?/g, '\n').replace(/[^\S\n]/g, ' ')
    .replace(REFERENCE_NUMBER, (match, digits) => PHONE_SHAPE.test(digits) ? match : REMOVED)
    .replace(FRENCH_NUMBER, match => FULL_PHONE.test(match.replace(/\D/g, '')) ? match : REMOVED)
    // Counts that together spell a phone number with its country code are one.
    .replace(STORY_COUNTS, (match, story) => FULL_PHONE.test(match.replace(/\D/g, ''))
      || (!story && match.match(/\d+/g).length < 3) ? match : REMOVED);
  // Only now: "order no 4567891230 twenty five days" keeps its order number.
  const numbers = spelledOut(typed)
    .replace(DATE, REMOVED)
    .replace(TIME, REMOVED)
    .replace(TIME_RANGE, REMOVED)
    .replace(DAY_LIST, REMOVED)
    .replace(SIZE, REMOVED)
    .replace(/@[\p{L}\p{M}\p{N}_.-]+/gu, REMOVED)
    .replace(WRITTEN_RANGE, REMOVED)
    .replace(SPACED_RANGE, (range, offset, whole) => {
      const before = whole.slice(0, offset);
      const after = whole.slice(offset + range.length);
      return RANGE_UNIT.test(after) || hasUnit(before, after) || BUDGET_BEFORE.test(before) ? REMOVED : range;
    });

  if (GLUED_NUMBER.test(numbers)) return true;
  for (const match of numbers.matchAll(NUMBER)) {
    const groups = groupsOf(match[0]);
    const digits = groups.join('');
    const international = /^\+|^[ (]*00/.test(match[0]);
    if (digits.length < (international ? 8 : 9)) continue;
    const plain = /^\d+$/.test(match[0]);
    // Longer than any phone number: the number of a post in its link.
    if (plain && digits.length > 15) continue;
    if (!international && isPlainList(groups)) continue;
    const amount = (AMOUNT.test(match[0]) || plain) && !digits.startsWith('0');
    if (!international && amount && !FULL_PHONE.test(digits)
      && hasUnit(numbers.slice(0, match.index), numbers.slice(match.index + match[0].length))) continue;
    return true;
  }
  for (const [match] of numbers.matchAll(LOOSE_NUMBER)) {
    const digits = groupsOf(match).join('');
    if (digits.length >= (/^\+|^[ (]*00/.test(match) ? 10 : 9)) return true;
  }
  for (const [match] of numbers.matchAll(GROUPED_NUMBER)) {
    if (!isPlainList(groupsOf(match))) return true;
  }
  return false;
}

export function hasContact(value) {
  return typeof value === 'string' && findContact(cleaned(value));
}

// File names are full of numbers that are no phone numbers: random ids, the moment of the recording and
// the numbers apps give. Ids and moments are taken out, and only what is left and written like a phone number counts.
const FILE_ID = /(?<![\p{L}\p{N}])(?:[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}|(?=[\da-f]*[a-f])[\da-f]{16,})(?![\p{L}\p{N}])/giu;
// 1767112345678, 1735580000, 20261230_194512345, 2026-12-30-19-45-12-345 (2)
const FILE_MOMENT = (() => {
  const day = String.raw`(?:20\d{2}([-_. ]?)(?:0[1-9]|1[0-2])\1(?:0[1-9]|[12]\d|3[01])`
    + String.raw`|(?:0[1-9]|[12]\d|3[01])([-_. ]?)(?:0[1-9]|1[0-2])\2(?:19|20)\d{2})`;
  const time = String.raw`(?:[-_. T]|[ ]at[ ])?(?:[01]\d|2[0-3])[-_.: ]?[0-5]\d(?:[-_.: ]?[0-5]\d(?:\d{3}|[-_.]\d{3,6})?)?(?:[-_ ]\d{1,2})?(?![\s._\p{Pd}]{0,2}\d)`;
  return new RegExp(String.raw`(?<!\d)(?:1[5-9]\d{8}(?:\d{3})?|${day}(?:${time})?)(?!\d)`, 'gu');
})();
const NAME_GAP = String.raw`[\s.()\p{Pd},_]{1,3}`;
const NAME_NUMBERS = new RegExp(String.raw`\+?[ ]?\(?\d+(?:${NAME_GAP}\d+)*`, 'gu');

// 06 12 34 56 78, 0612345678, 0532 123 45 67; with the country code but no "+": 90 532 123 45 67, 0033 6 12 34 56 78;
// without a code only in the usual groups: 202-555-0123, 532 123 45 67.
function isPhone(groups) {
  const digits = groups.join('');
  if (/^0[1-9]/.test(digits)) return digits.length === 10 || (digits.length === 11 && groups[0].length !== 2);
  return /^(?:00)?(?:905\d{9}|33[67]\d{8})$/.test(digits) || /^00(?:1|32|41|44|49)\d{8,11}$/.test(digits)
    || (/^(?:3,3,4|3,3,2,2)$/.test(groups.map(group => group.length)) && /^[2-9]/.test(digits) && !isPlainList(groups));
}

export function hasContactInFileName(name) {
  if (typeof name !== 'string') return false;
  const text = cleaned(name);
  if (hasAddress(text)) return true;
  const stem = text.replace(/\.(?=\d*[a-z])[a-z\d]{2,5}$/i, '').replace(FILE_ID, REMOVED).replace(FILE_MOMENT, REMOVED)
    .replace(DATE, REMOVED);
  for (const [match] of stem.matchAll(NAME_NUMBERS)) {
    const run = match.trim();
    const groups = run.match(/\d+/g);
    const digits = groups.join('');
    if (run.startsWith('+') && digits.length > 7) return true;
    for (let from = 0; from < groups.length; from++) {
      for (let to = from + 1; to <= groups.length && to <= from + 8; to++) if (isPhone(groups.slice(from, to))) return true;
    }
    // 5321234567 counts only as the whole name.
    if (run === stem.trim() && /^1?[2-9]\d{9}$/.test(digits) && !isPlainList(groups)) return true;
  }
  return false;
}
