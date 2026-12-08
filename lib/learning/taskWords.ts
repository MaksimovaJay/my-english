/**
 * New words and sentences hidden in the teacher's tasks, so everything a lesson uses can be studied.
 * Found items are translated automatically and shown to the teacher to check before they are added.
 */

import { LANGS, Lang, currentLang, lowerFor } from './language';

/** Small grammar words a learner meets everywhere: not worth a flashcard. */
const STOP_WORDS: Record<Lang, Set<string>> = {
  en: new Set(
    `a an the and or but if so to of in on at by for from with about as into than then there here this that these those
     i me my mine you your yours he him his she her hers it its we us our ours they them their theirs
     am is are was were be been being do does did done have has had having can could will would shall should may might must
     not no yes don't doesn't didn't isn't aren't wasn't weren't can't won't haven't hasn't i'm you're he's she's it's we're they're
     what where when who whom whose why how which very too also just only up down out off over again some any all each every
     one two three four five six seven eight nine ten mr mrs ms oh ok`.split(/\s+/),
  ),
  tr: new Set(
    `ve veya ya ama fakat ki de da mi mı mu mü ile için gibi kadar daha en çok az bir iki üç bu şu o ben sen biz siz onlar
     beni seni onu bizi sizi onları bana sana ona bize size onlara benim senin onun bizim sizin onların
     ne kim nerede nereye nereden nasıl neden niye hangi kaç var yok evet hayır değil her hiç şey gibi sonra önce
     şimdi çünkü eğer belki tamam lütfen merhaba`.split(/\s+/),
  ),
};

/** Task instructions («Read the text…», «Metni okuyun…») are not material to learn. */
const INSTRUCTION_START: Record<Lang, RegExp> = {
  en: /^(read|write|answer|listen|complete|match|look|choose|fill|put|ask|work|discuss|tell|say|talk|make|use|underline|circle|find|correct|check|translate|describe|practise|practice|repeat|compare|order|number|tick|cross|draw|guess|imagine|think|remember|try|let's)\b/i,
  tr: /^(aşağıdaki|örnek|okuyun|okuyunuz|yazın|yazınız|cevaplayın|cevaplayınız|yanıtlayın|dinleyin|dinleyiniz|tamamlayın|tamamlayınız|eşleştirin|eşleştiriniz|seçin|seçiniz|doldurun|doldurunuz|boşlukları|soruları|konuşun|çevirin|çeviriniz|sıralayın|işaretleyin|bakın|bulun|anlatın|tekrarlayın|kullanın|yapın|cümleleri|metni|resme|resimlere)(?![\p{L}])/iu,
};

const MARKER = /^\s*(##\s*|[✔✘💡•\-–—*]\s*|\d+\s*[.)\-:]\s*|[a-h]\)\s*)+/u;
const LETTERS = /\p{L}[\p{L}'’]*/gu;

function cleanLine(line: string): string {
  return line.replace(MARKER, '').trim();
}

const isInstruction = (line: string, lang: Lang) => INSTRUCTION_START[lang].test(lowerFor(line, lang));

/** Sentences of the tasks in the language studied (no Cyrillic), 3+ words, and not an instruction. */
export function taskSentences(text: string, lang: Lang = currentLang()): string[] {
  const out: string[] = [];
  for (const raw of text.split('\n')) {
    const line = cleanLine(raw);
    if (!line || /[а-яё]/i.test(line)) continue;
    for (const s of line.split(/(?<=[.?!])\s+/)) {
      const sentence = s.trim();
      const words = sentence.match(LETTERS) ?? [];
      if (words.length >= 3 && /\p{L}/u.test(sentence[0]) && !isInstruction(sentence, lang) && !sentence.endsWith(':')) out.push(sentence);
    }
  }
  return [...new Set(out)];
}

/** Base forms worth checking for an English word: visited → visit, cities → city, making → make… */
function forms(word: string): string[] {
  const out = [word];
  const add = (w: string) => w.length > 1 && out.push(w);
  if (word.endsWith("'s")) add(word.slice(0, -2));
  if (word.endsWith('ies')) add(`${word.slice(0, -3)}y`);
  if (word.endsWith('es')) add(word.slice(0, -2));
  if (word.endsWith('s')) add(word.slice(0, -1));
  if (word.endsWith('ied')) add(`${word.slice(0, -3)}y`);
  if (word.endsWith('ed')) {
    add(word.slice(0, -2));
    add(word.slice(0, -1));
    if (/(.)\1ed$/.test(word)) add(word.slice(0, -3)); // stopped → stop
  }
  if (word.endsWith('ing')) {
    add(word.slice(0, -3));
    add(`${word.slice(0, -3)}e`);
    if (/(.)\1ing$/.test(word)) add(word.slice(0, -4)); // swimming → swim
  }
  return out;
}

// ── Turkish: one word, many endings (ev, evim, evde, eve…) ───────

/** What can follow a Turkish stem: case, plural, «мой», verb tenses and persons… */
const TR_SUFFIX_START =
  /^(l[ae]r|[dt][ae]n?|[dt][ıiuü]|y?[ae]|y?[ıiuü]|n[ıiuü]n|n[ae]|n[ıiuü]|s[ıiuü]|[ıiuü]?m|[ıiuü]?n|[ıiuü]?z|m[ae]|m[ıiuü]|y?[ae]c[ae]k|y?[ae]b[ıi]l|[ıiuü]?yor|y?l[ae]|[cç][ae]|[cç][ıiuü]|k|ken|s[ae]|ş)/;

/** Endings after a two-letter noun: ev-de, ev-e, ev-im, su-yu, ev-ler. */
const TR_SHORT_SUFFIX = /^(l[ae]r|[dt][ae]n?$|[dt][ae]$|y?[ae]$|y?[ıiuü]$|[ıiuü]m|[ıiuü]n|[ıiuü]z|y?l[ae]$)/;

const SOFT: Record<string, string> = { p: 'b', ç: 'c', t: 'd', k: 'ğ' };

/** The beginnings a known Turkish word keeps when endings are added: kitap → kitab-, şehir → şehr-, gitmek → git-, gid-. */
interface Stem {
  text: string;
  verb: boolean;
}

function turkishStems(word: string): Stem[] {
  const out = new Map<string, boolean>([[word, false]]);
  const verb = /^(.{2,})m[ae]k$/.exec(word);
  if (verb && word !== 'ekmek') {
    const stem = verb[1];
    out.set(stem, true);
    if (/[ae]$/.test(stem) && stem.length > 2) out.set(stem.slice(0, -1), true); // bekle → bekl-iyor
    if (stem.endsWith('t')) out.set(`${stem.slice(0, -1)}d`, true); // git → gid-
    if (stem === 'ye' || stem === 'de') out.set(`${stem[0]}iy`, true);
  }
  const add = (s: string) => out.has(s) || out.set(s, false);
  const last = word[word.length - 1];
  if (SOFT[last] && word.length > 3) add(word.slice(0, -1) + SOFT[last]);
  const drop = /^(.+[^aeıioöuü])[ıiuü]([lnrz])$/.exec(word); // şehir → şehr, oğul → oğl
  if (drop && word.length > 3) add(drop[1] + drop[2]);
  return [...out].map(([text, isVerb]) => ({ text, verb: isVerb }));
}

/** Is this Turkish word form one of the known words with endings on it? */
function knownTurkish(token: string, known: Set<string>, stems: Stem[]): boolean {
  if (known.has(token)) return true;
  return stems.some(({ text: s, verb }) => {
    if (!token.startsWith(s) || s.length < 2) return false;
    const rest = token.slice(s.length);
    // Two-letter nouns only take plain noun endings, so «el» (рука) does not make «elma» known.
    return rest === '' || (s.length === 2 && !verb ? TR_SHORT_SUFFIX : TR_SUFFIX_START).test(rest);
  });
}

/** Strip the common endings, only to group forms of one word together (evim, evde, eve → ev). */
const TR_ENDING = /(l[ae]r|[dt][ae]n|[dt][ae]|y?l[ae]|n[ıiuü]n|[ıiuü]?m[ıiuü]z|[ıiuü]?n[ıiuü]z|[ıiuü]?yor(um|sun|uz|sunuz|lar)?|s[ıiuü]|y[ıiuü]|y[ae]|[ıiuü]m|[ıiuü]n|m|n|[ıiuü]|[ae])$/;
function roughStem(word: string): string {
  let w = word;
  for (let i = 0; i < 4; i++) {
    const cut = w.replace(TR_ENDING, '');
    if (cut === w || cut.length < 2 || !/[aeıioöuü]/.test(cut)) break;
    w = cut;
  }
  return w;
}

/** Lower-cased text of everything already studied, phrases split into their words too. */
export function knownWordSet(studied: string[], lang: Lang = currentLang()): Set<string> {
  const known = new Set<string>();
  for (const e of studied) {
    const lower = lowerFor(e, lang).trim();
    known.add(lower);
    for (const w of lower.match(LETTERS) ?? []) known.add(w.replace(/['’]$/, ''));
  }
  return known;
}

/**
 * Words of the text that are not studied yet: no grammar words, no names
 * (capitalised in the middle of a sentence), nothing shorter than 3 letters.
 * In Turkish a word with endings counts as known when its base is (evde → ev), and
 * several forms of one new word come out once, in the shortest form seen.
 */
export function newTaskWords(text: string, known: Set<string>, lang: Lang = currentLang()): string[] {
  const stop = STOP_WORDS[lang];
  const stems = lang === 'tr' ? [...known].filter((k) => !k.includes(' ')).flatMap(turkishStems) : [];
  const found = new Map<string, boolean>(); // word → seen in lower case at least once
  for (const raw of text.split('\n')) {
    const line = cleanLine(raw);
    if (/[а-яё]/i.test(line) || isInstruction(line, lang)) continue; // the task's own wording is not material
    for (const sentence of line.split(/(?<=[.?!])\s+/)) {
      const tokens = sentence.match(LETTERS) ?? [];
      tokens.forEach((token, i) => {
        // Turkish names take endings after an apostrophe: İstanbul'da — the name itself is not a word to learn.
        const bare = lang === 'tr' ? token.split(/['’]/)[0] : token;
        const word = lowerFor(bare, lang).replace(/['’]$/, '');
        if (word.length < 3 || stop.has(word)) return;
        if (lang === 'tr' ? knownTurkish(word, known, stems) : forms(word).some((f) => known.has(f) || stop.has(f))) return;
        const lowerHere = bare[0] === lowerFor(bare[0], lang) || i === 0;
        found.set(word, (found.get(word) ?? false) || lowerHere);
      });
    }
  }
  // A word only ever written with a capital mid-sentence is a name (Anna, London).
  const words = [...found.entries()].filter(([, lower]) => lower).map(([w]) => w);
  if (lang !== 'tr') return words;
  // Forms of one new word (arkadaş, arkadaşım, arkadaşlar) come out once, in the shortest form.
  const kept: string[] = [];
  for (const w of [...words].sort((a, b) => a.length - b.length)) {
    const sameWord = kept.some((k) => roughStem(k) === roughStem(w) || knownTurkish(w, new Set([k]), turkishStems(k)));
    if (!sameWord) kept.push(w);
  }
  return words.filter((w) => kept.includes(w)); // in the order of the text
}
export const TRANSLATE_URL = 'https://api.mymemory.translated.net/get';

/** English → Russian through a free online translator; null when it is unreachable or gives nothing. */
export async function translateEnRu(text: string, fetchFn: typeof fetch = fetch): Promise<string | null> {
  try {
    const res = await fetchFn(`${TRANSLATE_URL}?q=${encodeURIComponent(text)}&langpair=${LANGS[currentLang()].translate}|ru`);
    if (!res.ok) return null;
    const json = (await res.json()) as { responseData?: { translatedText?: string } };
    const out = json.responseData?.translatedText?.trim();
    if (!out || /MYMEMORY WARNING|QUERY LENGTH|INVALID/i.test(out) || !/[а-яё]/i.test(out)) return null;
    return out;
  } catch {
    return null;
  }
}

export interface TaskFind {
  kind: 'word' | 'sentence';
  english: string;
}

/**
 * Everything new in a lesson's tasks (and card questions): words not studied yet and sentences to learn.
 * `skip` holds what is already in the base, in the lesson, or turned down before.
 */
export function findTaskMaterial(tasks: string[], questions: string[], skip: string[]): TaskFind[] {
  const known = knownWordSet(skip);
  const skipped = new Set(skip.map((s) => s.trim().toLowerCase()));
  const text = [...tasks, ...questions].join('\n');
  const words = newTaskWords(text, known).map((english): TaskFind => ({ kind: 'word', english }));
  const sentences = taskSentences(tasks.join('\n'))
    .filter((s) => !skipped.has(s.toLowerCase()))
    .map((english): TaskFind => ({ kind: 'sentence', english }));
  return [...words, ...sentences];
}