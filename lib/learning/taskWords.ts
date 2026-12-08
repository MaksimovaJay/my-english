/**
 * New words and sentences hidden in the teacher's tasks, so everything a lesson uses can be studied.
 * Found items are translated automatically and shown to the teacher to check before they are added.
 */

/** Small grammar words a learner meets everywhere: not worth a flashcard. */
const STOP_WORDS = new Set(
  `a an the and or but if so to of in on at by for from with about as into than then there here this that these those
   i me my mine you your yours he him his she her hers it its we us our ours they them their theirs
   am is are was were be been being do does did done have has had having can could will would shall should may might must
   not no yes don't doesn't didn't isn't aren't wasn't weren't can't won't haven't hasn't i'm you're he's she's it's we're they're
   what where when who whom whose why how which very too also just only up down out off over again some any all each every
   one two three four five six seven eight nine ten mr mrs ms oh ok`.split(/\s+/),
);

/** Task instructions («Read the text…») are not material to learn. */
const INSTRUCTION_START = /^(read|write|answer|listen|complete|match|look|choose|fill|put|ask|work|discuss|tell|say|talk|make|use|underline|circle|find|correct|check|translate|describe|practise|practice|repeat|compare|order|number|tick|cross|draw|guess|imagine|think|remember|try|let's)\b/i;

const MARKER = /^\s*(##\s*|[✔✘💡•\-–—*]\s*|\d+\s*[.)\-:]\s*|[a-h]\)\s*)+/u;

function cleanLine(line: string): string {
  return line.replace(MARKER, '').trim();
}

/** Sentences of the tasks that are English (no Cyrillic), 3+ words, and not an instruction. */
export function taskSentences(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.split('\n')) {
    const line = cleanLine(raw);
    if (!line || /[а-яё]/i.test(line)) continue;
    for (const s of line.split(/(?<=[.?!])\s+/)) {
      const sentence = s.trim();
      const words = sentence.match(/[a-z']+/gi) ?? [];
      if (words.length >= 3 && /[a-z]/i.test(sentence[0]) && !INSTRUCTION_START.test(sentence) && !sentence.endsWith(':')) out.push(sentence);
    }
  }
  return [...new Set(out)];
}

/** Base forms worth checking for a word: visited → visit, cities → city, making → make… */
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

/** Lower-cased English of everything already studied, phrases split into their words too. */
export function knownWordSet(english: string[]): Set<string> {
  const known = new Set<string>();
  for (const e of english) {
    const lower = e.toLowerCase().trim();
    known.add(lower);
    for (const w of lower.match(/[a-z']+/g) ?? []) known.add(w);
  }
  return known;
}

/**
 * Words of the text that are not studied yet: no grammar words, no names
 * (capitalised in the middle of a sentence), nothing shorter than 3 letters.
 */
export function newTaskWords(text: string, known: Set<string>): string[] {
  const found = new Map<string, boolean>(); // word → seen in lower case at least once
  for (const raw of text.split('\n')) {
    const line = cleanLine(raw);
    if (/[а-яё]/i.test(line) || INSTRUCTION_START.test(line)) continue; // the task's own wording is not material
    for (const sentence of line.split(/(?<=[.?!])\s+/)) {
      const tokens = sentence.match(/[A-Za-z][A-Za-z']*/g) ?? [];
      tokens.forEach((token, i) => {
        const word = token.toLowerCase().replace(/'$/, '');
        if (word.length < 3 || STOP_WORDS.has(word)) return;
        if (forms(word).some((f) => known.has(f) || STOP_WORDS.has(f))) return;
        const lowerHere = token[0] === token[0].toLowerCase() || i === 0;
        found.set(word, (found.get(word) ?? false) || lowerHere);
      });
    }
  }
  // A word only ever written with a capital mid-sentence is a name (Anna, London).
  return [...found.entries()].filter(([, lower]) => lower).map(([w]) => w);
}

import { LANGS, currentLang } from './language';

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