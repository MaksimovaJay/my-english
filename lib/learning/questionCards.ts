import { shuffled } from './games';

/** «Карты-вопросы»: a deck of conversation questions, drawn one by one and answered out loud. */
export interface QuestionDeck {
  id: string;
  title: string;
  emoji: string;
  questions: string[];
}

export const QUESTION_DECKS: QuestionDeck[] = [
  {
    id: 'last-holiday',
    title: 'My last holiday',
    emoji: '🏖',
    questions: [
      'Where were you on your last holiday?',
      'Was the weather hot or cold?',
      'Was your hotel good?',
      'Was it near the sea?',
      'Were the people friendly?',
      'Was the food delicious?',
      'When did you go on your last trip?',
      'How did you get there? Did you fly by plane?',
      'Who did you go with?',
      'How long did you stay there?',
      'What did you eat and drink every morning?',
      'Did you swim in the sea or in the pool?',
      'What places did you see?',
      'Did you walk a lot?',
      'What did you buy at the market or shops?',
      'Did you take many photos?',
      'What happened on your trip? Did you have any problems?',
      'Did you like your holiday? Why?',
    ],
  },
];

export const CUSTOM_DECK_ID = 'custom';
export const CUSTOM_DECK_KEY = 'mjay-question-cards-custom';

/** One question per line; list numbering («1.», «7)», «12 -») and empty lines are dropped. */
export function parseQuestions(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*\d+\s*[.)\-:]\s*/, '').trim())
    .filter(Boolean);
}

/** A shuffled draw order for a deck of n cards. */
export function deckOrder(n: number, random: () => number = Math.random): number[] {
  return shuffled(Array.from({ length: n }, (_, i) => i), random);
}
