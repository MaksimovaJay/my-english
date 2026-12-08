/**
 * Turkish word forms for the games: vowel harmony, case / plural / «мой» endings on nouns,
 * and verb conjugation (present -iyor, past -di, future -ecek, «могу» -ebilir).
 */

const VOWELS = 'aeıioöuü';
const BACK = 'aıou';
const HARD = 'çfhkpsşt';

export const isVowel = (ch: string) => VOWELS.includes(ch);
const lastChar = (s: string) => s[s.length - 1] ?? '';

export function lastVowel(word: string): string {
  for (let i = word.length - 1; i >= 0; i--) if (isVowel(word[i])) return word[i];
  return 'e';
}

/** Two-way harmony: a / e. */
export function harmony2(word: string): 'a' | 'e' {
  return BACK.includes(lastVowel(word)) ? 'a' : 'e';
}

/** Four-way harmony: ı / i / u / ü. */
export function harmony4(word: string): 'ı' | 'i' | 'u' | 'ü' {
  const v = lastVowel(word);
  if (v === 'a' || v === 'ı') return 'ı';
  if (v === 'e' || v === 'i') return 'i';
  if (v === 'o' || v === 'u') return 'u';
  return 'ü';
}

const endsHard = (word: string) => HARD.includes(lastChar(word));

// ── Nouns ────────────────────────────────────────────────────────

export type NounCase = 'plural' | 'where' | 'to' | 'from' | 'my';

export const NOUN_CASES: Record<NounCase, { label: string; hint: string }> = {
  plural: { label: 'много (мн. число)', hint: '-lar после a, ı, o, u · -ler после e, i, ö, ü' },
  where: { label: 'где? (в / на …)', hint: '-da / -de; после ç f h k p s ş t → -ta / -te' },
  to: { label: 'куда? (в / на …)', hint: '-a / -e; после гласной -ya / -ye' },
  from: { label: 'откуда? (из / с …)', hint: '-dan / -den; после ç f h k p s ş t → -tan / -ten' },
  my: { label: 'мой / моя …', hint: 'после согласной -ım / -im / -um / -üm, после гласной просто -m' },
};

export interface Noun {
  tr: string;
  ru: string;
  /** Stem before a vowel ending, when the last consonant softens: kitap → kitab-. */
  soft?: string;
}

/** Nouns from the course, with the softening they need. */
export const SUFFIX_NOUNS: Noun[] = [
  { tr: 'ev', ru: 'дом' }, { tr: 'kitap', ru: 'книга', soft: 'kitab' }, { tr: 'araba', ru: 'машина' },
  { tr: 'okul', ru: 'школа' }, { tr: 'kedi', ru: 'кошка' }, { tr: 'köpek', ru: 'собака', soft: 'köpeğ' },
  { tr: 'çocuk', ru: 'ребёнок', soft: 'çocuğ' }, { tr: 'oda', ru: 'комната' }, { tr: 'masa', ru: 'стол' },
  { tr: 'şehir', ru: 'город', soft: 'şehr' }, { tr: 'deniz', ru: 'море' }, { tr: 'otel', ru: 'отель' },
  { tr: 'market', ru: 'магазин' }, { tr: 'plaj', ru: 'пляж' }, { tr: 'iş', ru: 'работа' },
  { tr: 'hastane', ru: 'больница' }, { tr: 'anne', ru: 'мама' }, { tr: 'arkadaş', ru: 'друг' },
  { tr: 'kahve', ru: 'кофе' }, { tr: 'ekmek', ru: 'хлеб', soft: 'ekmeğ' }, { tr: 'otobüs', ru: 'автобус' },
  { tr: 'uçak', ru: 'самолёт', soft: 'uçağ' }, { tr: 'gün', ru: 'день' }, { tr: 'göz', ru: 'глаз' },
  { tr: 'yol', ru: 'дорога' }, { tr: 'kız', ru: 'девочка / дочь' }, { tr: 'park', ru: 'парк' },
];

/** The ending alone, e.g. «de», «ya», «ım». */
export function nounEnding(noun: Noun, c: NounCase): string {
  const w = noun.tr;
  const a = harmony2(w);
  const vowelEnd = isVowel(lastChar(w));
  switch (c) {
    case 'plural':
      return `l${a}r`;
    case 'where':
      return `${endsHard(w) ? 't' : 'd'}${a}`;
    case 'from':
      return `${endsHard(w) ? 't' : 'd'}${a}n`;
    case 'to':
      return vowelEnd ? `y${a}` : a;
    case 'my':
      return vowelEnd ? 'm' : `${harmony4(w)}m`;
  }
}

/** The whole word: ev → evde, kitap → kitaba, köpek → köpeğim. */
export function nounForm(noun: Noun, c: NounCase): string {
  const ending = nounEnding(noun, c);
  const stem = noun.soft && isVowel(ending[0]) ? noun.soft : noun.tr;
  return stem + ending;
}

/** Endings to choose from: the right one and its look-alikes. */
export function endingChoices(noun: Noun, c: NounCase): string[] {
  const all: Record<NounCase, string[]> = {
    plural: ['lar', 'ler'],
    where: ['da', 'de', 'ta', 'te'],
    from: ['dan', 'den', 'tan', 'ten'],
    to: ['a', 'e', 'ya', 'ye'],
    my: ['m', 'ım', 'im', 'um', 'üm'],
  };
  const right = nounEnding(noun, c);
  // «мой» after a vowel is just -m; after a consonant -m alone is never right, so it stays a trap.
  return all[c].includes(right) ? all[c] : [right, ...all[c]];
}

// ── Verbs ────────────────────────────────────────────────────────

export type Person = 'ben' | 'sen' | 'o' | 'biz' | 'siz' | 'onlar';
export const PERSONS: Person[] = ['ben', 'sen', 'o', 'biz', 'siz', 'onlar'];
export const PERSON_RU: Record<Person, string> = { ben: 'я', sen: 'ты', o: 'он / она', biz: 'мы', siz: 'вы', onlar: 'они' };

export type Tense = 'present' | 'present-neg' | 'present-q' | 'past' | 'future' | 'can';

export const TENSES: Record<Tense, { label: string; hint: string }> = {
  present: { label: 'Сейчас (-iyor)', hint: 'основа + ıyor/iyor/uyor/üyor + um, sun, —, uz, sunuz, lar' },
  'present-neg': { label: 'Сейчас — НЕ', hint: 'основа + m + ı/i/u/ü + yor: gelmiyorum' },
  'present-q': { label: 'Сейчас — ?', hint: 'geliyor + отдельно mu + лицо: geliyor musun?' },
  past: { label: 'Прошлое (-di)', hint: 'основа + dı/di/du/dü (после твёрдых t) + m, n, —, k, nız, lar' },
  future: { label: 'Будущее (-ecek)', hint: 'основа + ecek/acak (после гласной y), k → ğ перед гласной' },
  can: { label: 'Могу (-ebilir)', hint: 'основа + ebil/abil (после гласной y) + ir + im, sin, —, iz, siniz, ler' },
};

/** Infinitive → stem: gelmek → gel, «yardım etmek» → «yardım et». */
export function verbStem(infinitive: string): string {
  return infinitive.replace(/m[ae]k$/, '');
}

/** gitmek → gid-, etmek → ed- before a vowel; yemek / demek → yi- / di-. */
function vowelStem(stem: string): string {
  if (/(^|\s)git$/.test(stem)) return stem.replace(/git$/, 'gid');
  if (/(^|\s)et$/.test(stem)) return stem.replace(/et$/, 'ed');
  if (stem === 'ye' || stem === 'de') return `${stem[0]}iy`;
  return stem;
}

function iyor(stem: string): string {
  if (stem === 'ye' || stem === 'de') return `${stem[0]}iyor`;
  const s = vowelStem(stem);
  if (isVowel(lastChar(s))) {
    if ('ae'.includes(lastChar(s))) {
      const cut = s.slice(0, -1);
      return `${cut}${harmony4(cut)}yor`;
    }
    return `${s}yor`;
  }
  return `${s}${harmony4(s)}yor`;
}

const IYOR_PERSON: Record<Person, string> = { ben: 'um', sen: 'sun', o: '', biz: 'uz', siz: 'sunuz', onlar: 'lar' };
const MU_PERSON: Record<Person, string> = { ben: 'muyum', sen: 'musun', o: 'mu', biz: 'muyuz', siz: 'musunuz', onlar: '' };

export function conjugate(infinitive: string, person: Person, tense: Tense): string {
  const stem = verbStem(infinitive);
  switch (tense) {
    case 'present':
      return iyor(stem) + IYOR_PERSON[person];
    case 'present-neg':
      return `${stem}m${harmony4(stem)}yor${IYOR_PERSON[person]}`;
    case 'present-q':
      return person === 'onlar' ? `${iyor(stem)}lar mı?` : `${iyor(stem)} ${MU_PERSON[person]}?`;
    case 'past': {
      const v = harmony4(stem);
      const base = `${stem}${endsHard(stem) ? 't' : 'd'}${v}`;
      const ends: Record<Person, string> = { ben: 'm', sen: 'n', o: '', biz: 'k', siz: `n${v}z`, onlar: `l${harmony2(base)}r` };
      return base + ends[person];
    }
    case 'future': {
      const s = vowelStem(stem);
      const a = harmony2(stem);
      const base = `${s}${isVowel(lastChar(s)) ? 'y' : ''}${a}c${a}`;
      const v = a === 'a' ? 'ı' : 'i';
      const ends: Record<Person, string> = { ben: `ğ${v}m`, sen: `ks${v}n`, o: 'k', biz: `ğ${v}z`, siz: `ks${v}n${v}z`, onlar: `kl${a}r` };
      return base + ends[person];
    }
    case 'can': {
      const s = vowelStem(stem);
      const base = `${s}${isVowel(lastChar(s)) ? 'y' : ''}${harmony2(stem)}bilir`;
      const ends: Record<Person, string> = { ben: 'im', sen: 'sin', o: '', biz: 'iz', siz: 'siniz', onlar: 'ler' };
      return base + ends[person];
    }
  }
}

/** Verbs among the words: «-mak / -mek» endings, without the nouns that only look like verbs. */
const NOT_VERBS = new Set(['ekmek']);
export function isTurkishVerb(word: string): boolean {
  const w = word.trim().toLocaleLowerCase('tr-TR');
  return /m[ae]k$/.test(w) && !NOT_VERBS.has(w) && w.split(/\s+/).length <= 2;
}
