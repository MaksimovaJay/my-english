/**
 * «Кубики»: roll two six-sided dice — each face gives one part of the task
 * (who / which form / which time…) — and say a sentence out loud.
 * The teacher can add a word that must be used in the sentence.
 */

export const DIE_FACES = 6;

export interface Subject {
  text: string; // as it starts a sentence: «My friends»
  inner: string; // inside a question: «my friends»
  pronoun: string; // for short answers: «they»
  third: boolean; // he / she / it → likes, does, is
  be: 'am' | 'is' | 'are';
}

const subject = (text: string, pronoun: string, third: boolean, be: Subject['be'], inner = text.toLowerCase()): Subject => ({
  text, inner, pronoun, third, be,
});

export const SUBJECTS: Subject[] = [
  subject('She', 'she', true, 'is'),
  subject('I', 'I', false, 'am', 'I'),
  subject('Tom', 'he', true, 'is', 'Tom'),
  subject('My friends', 'they', false, 'are'),
  subject('This dog', 'it', true, 'is'),
  subject('You and I', 'we', false, 'are', 'you and I'),
];

export type Form = 'present' | 'past' | 'plus' | 'minus' | 'question' | 'all';
export type TimeMarker = 'every day' | 'yesterday' | 'tomorrow' | 'now' | 'last summer' | 'usually';

export interface DiceFace {
  label: string;
  note?: string; // small Russian explanation under the label
  subject?: Subject;
  form?: Form;
  time?: TimeMarker;
}

export interface Die {
  name: string;
  faces: DiceFace[];
}

export interface DiceMode {
  id: string;
  title: string;
  emoji: string;
  rules: string;
  dice: [Die, Die];
}

const subjectDie: Die = { name: 'Кто', faces: SUBJECTS.map((s) => ({ label: s.text, subject: s })) };

export const DICE_MODES: DiceMode[] = [
  {
    id: 'who-how',
    title: 'Кто + Как',
    emoji: '🧑',
    rules: 'Первый кубик — кто. Второй — в какой форме сказать: настоящее, прошедшее, утверждение (+), отрицание (−), вопрос (?) или вопрос и оба ответа (? + −).',
    dice: [
      subjectDie,
      {
        name: 'Как',
        faces: [
          { label: 'Настоящее', note: 'Present Simple', form: 'present' },
          { label: 'Прошедшее', note: 'Past Simple', form: 'past' },
          { label: '+', note: 'утверждение', form: 'plus' },
          { label: '−', note: 'отрицание', form: 'minus' },
          { label: '?', note: 'вопрос', form: 'question' },
          { label: '? + −', note: 'вопрос и оба ответа', form: 'all' },
        ],
      },
    ],
  },
  {
    id: 'who-when',
    title: 'Кто + Когда',
    emoji: '⏰',
    rules: 'Первый кубик — кто. Второй — когда. По слову «когда» выберите время глагола: yesterday → прошедшее, tomorrow → будущее, now → сейчас (-ing).',
    dice: [
      subjectDie,
      {
        name: 'Когда',
        faces: [
          { label: 'every day', note: 'каждый день', time: 'every day' },
          { label: 'yesterday', note: 'вчера', time: 'yesterday' },
          { label: 'tomorrow', note: 'завтра', time: 'tomorrow' },
          { label: 'now', note: 'сейчас', time: 'now' },
          { label: 'last summer', note: 'прошлым летом', time: 'last summer' },
          { label: 'usually', note: 'обычно', time: 'usually' },
        ],
      },
    ],
  },
  {
    id: 'ask',
    title: 'Задай вопрос',
    emoji: '❓',
    rules: 'Первый кубик — вопросительное слово. Второй — время. Задайте вопрос преподавателю, он отвечает — потом поменяйтесь.',
    dice: [
      {
        name: 'Вопрос',
        faces: [
          { label: 'What', note: 'что' },
          { label: 'Where', note: 'где / куда' },
          { label: 'When', note: 'когда' },
          { label: 'Who', note: 'кто' },
          { label: 'Why', note: 'почему' },
          { label: 'How', note: 'как' },
        ],
      },
      {
        name: 'Время',
        faces: [
          { label: 'Настоящее', note: 'do / does', form: 'present' },
          { label: 'Прошедшее', note: 'did', form: 'past' },
          { label: 'Будущее', note: 'will' },
          { label: 'Сейчас', note: 'am / is / are + -ing' },
          { label: 'can', note: 'могу / умею' },
          { label: 'Любое', note: 'на выбор' },
        ],
      },
    ],
  },
];

export const CUSTOM_MODE_ID = 'custom';
export const CUSTOM_DICE_KEY = 'mjay-dice-custom';

export function defaultCustomDice(): [Die, Die] {
  return [
    { name: 'Кубик 1', faces: Array.from({ length: DIE_FACES }, () => ({ label: '' })) },
    { name: 'Кубик 2', faces: Array.from({ length: DIE_FACES }, () => ({ label: '' })) },
  ];
}

/** 0…5: which face came up. */
export function rollDie(random: () => number = Math.random): number {
  return Math.min(DIE_FACES - 1, Math.floor(random() * DIE_FACES));
}

/** Index of the face that comes up; faces left empty on own dice never come up. */
export function rollFace(faces: DiceFace[], random: () => number = Math.random): number {
  const filled = faces.map((f, i) => (f.label.trim() ? i : -1)).filter((i) => i >= 0);
  if (filled.length === 0) return rollDie(random);
  return filled[Math.min(filled.length - 1, Math.floor(random() * filled.length))];
}

// ── Подсказки ────────────────────────────────────────────────────

const presentPlus = (s: Subject) => `${s.text} ${s.third ? 'likes' : 'like'} ice-cream.`;
const presentMinus = (s: Subject) => `${s.text} ${s.third ? "doesn't" : "don't"} like ice-cream.`;
const presentQuestion = (s: Subject) => `${s.third ? 'Does' : 'Do'} ${s.inner} like ice-cream?`;
const presentAnswers = (s: Subject) =>
  `Yes, ${s.pronoun} ${s.third ? 'does' : 'do'}. / No, ${s.pronoun} ${s.third ? "doesn't" : "don't"}.`;
const pastPlus = (s: Subject) => `${s.text} liked ice-cream.`;
const pastMinus = (s: Subject) => `${s.text} didn't like ice-cream.`;
const pastQuestion = (s: Subject) => `Did ${s.inner} like ice-cream?`;
const pastAnswers = (s: Subject) => `Yes, ${s.pronoun} did. / No, ${s.pronoun} didn't.`;

function formHints(s: Subject, form: Form): string[] {
  switch (form) {
    case 'present':
      return [presentPlus(s), presentMinus(s), presentQuestion(s)];
    case 'past':
      return [pastPlus(s), pastMinus(s), pastQuestion(s)];
    case 'plus':
      return [presentPlus(s), pastPlus(s)];
    case 'minus':
      return [presentMinus(s), pastMinus(s)];
    case 'question':
      return [presentQuestion(s), pastQuestion(s)];
    case 'all':
      return [`${presentQuestion(s)} — ${presentAnswers(s)}`, `${pastQuestion(s)} — ${pastAnswers(s)}`];
  }
}

function timeHints(s: Subject, time: TimeMarker): string[] {
  switch (time) {
    case 'every day':
    case 'usually': {
      const sentence = time === 'usually' ? `${s.text} usually ${s.third ? 'plays' : 'play'} tennis.` : `${s.text} ${s.third ? 'plays' : 'play'} tennis every day.`;
      return [`Present Simple: глагол${s.third ? ' + s' : ''}`, sentence];
    }
    case 'yesterday':
    case 'last summer':
      return ['Past Simple: глагол + ed / 2-я форма', `${s.text} played tennis ${time}.`];
    case 'tomorrow':
      return ['Future Simple: will + глагол', `${s.text} will play tennis tomorrow.`];
    case 'now':
      return [`Present Continuous: ${s.be} + глагол-ing`, `${s.text} ${s.be} playing tennis now.`];
  }
}

const ASK_HINTS: Record<string, string> = {
  Настоящее: '{q} do you …? / {q} does she …?',
  Прошедшее: '{q} did you …?',
  Будущее: '{q} will you …?',
  Сейчас: '{q} are you …-ing? / {q} is she …-ing?',
  can: '{q} can you …?',
  Любое: 'Выберите время сами 🙂',
};

/** Pattern and example sentences for the rolled faces; empty when the mode has none (own dice). */
export function diceHints(a: DiceFace, b: DiceFace): string[] {
  if (a.subject && b.form) return formHints(a.subject, b.form);
  if (a.subject && b.time) return timeHints(a.subject, b.time);
  const ask = ASK_HINTS[b.label];
  if (!ask || a.subject) return [];
  const hints = [ask.split('{q}').join(a.label)];
  if (a.label === 'Who') hints.push('Если «кто» — это тот, кто делает, do не нужно: Who likes ice-cream?');
  return hints;
}