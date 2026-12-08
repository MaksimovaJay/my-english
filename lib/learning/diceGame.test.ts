import { describe, it, expect } from 'vitest';
import { DICE_MODES, SUBJECTS, diceHints, rollDie } from './diceGame';
import { QUESTION_DECKS, deckOrder, parseQuestions } from './questionCards';

const mode = (id: string) => DICE_MODES.find((m) => m.id === id)!;
const face = (modeId: string, die: 0 | 1, label: string) => mode(modeId).dice[die].faces.find((f) => f.label === label)!;

describe('dice game', () => {
  it('every die has six faces', () => {
    DICE_MODES.forEach((m) => m.dice.forEach((d) => expect(d.faces).toHaveLength(6)));
  });

  it('rolls 0…5', () => {
    expect(rollDie(() => 0)).toBe(0);
    expect(rollDie(() => 0.999)).toBe(5);
  });

  it('builds do/does hints from who + how', () => {
    expect(diceHints(face('who-how', 0, 'She'), face('who-how', 1, '−'))).toEqual([
      "She doesn't like ice-cream.",
      "She didn't like ice-cream.",
    ]);
    expect(diceHints(face('who-how', 0, 'My friends'), face('who-how', 1, '? + −'))[0]).toBe(
      "Do my friends like ice-cream? — Yes, they do. / No, they don't.",
    );
    expect(diceHints(face('who-how', 0, 'I'), face('who-how', 1, '?'))[1]).toBe('Did I like ice-cream?');
  });

  it('picks the tense from the time word', () => {
    expect(diceHints(face('who-when', 0, 'Tom'), face('who-when', 1, 'now'))).toEqual([
      'Present Continuous: is + глагол-ing',
      'Tom is playing tennis now.',
    ]);
    expect(diceHints(face('who-when', 0, 'I'), face('who-when', 1, 'every day'))[1]).toBe('I play tennis every day.');
  });

  it('gives a question pattern for question words', () => {
    expect(diceHints(face('ask', 0, 'Where'), face('ask', 1, 'Прошедшее'))).toEqual(['Where did you …?']);
    expect(diceHints(face('ask', 0, 'Who', ), face('ask', 1, 'can'))).toHaveLength(2);
  });

  it('has no hints for own dice', () => {
    expect(diceHints({ label: 'cat' }, { label: 'red' })).toEqual([]);
  });

  it('knows six subjects', () => expect(SUBJECTS).toHaveLength(6));
});

describe('question cards', () => {
  it('has the holiday deck', () => {
    expect(QUESTION_DECKS[0].questions).toHaveLength(18);
  });

  it('parses pasted questions and drops numbering', () => {
    expect(parseQuestions('Where were you?\n\n2. Was it hot?\n10) Did you swim?\n  ')).toEqual([
      'Where were you?',
      'Was it hot?',
      'Did you swim?',
    ]);
  });

  it('shuffles every card exactly once', () => {
    expect([...deckOrder(5)].sort()).toEqual([0, 1, 2, 3, 4]);
  });
});
