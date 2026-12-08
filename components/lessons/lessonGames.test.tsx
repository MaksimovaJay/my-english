import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { LessonForm } from './LessonForm';
import { QuestionCards } from '@/components/games/QuestionCards';
import { DiceGame, ROLL_MS } from '@/components/games/DiceGame';
import { applyLessonEdits, buildLesson, lessonToInput } from '@/lib/learning/lessons';
import { lessonDeck, lessonDecks, lessonDiceMode, lessonDiceModes } from '@/lib/learning/lessonGames';
import { useSettingsStore } from '@/lib/storage/settingsStore';

beforeEach(() => {
  window.localStorage.clear();
  useSettingsStore.setState({ bests: {}, daily: null });
});
afterEach(() => vi.useRealTimers());

const custom = { mode: 'custom', names: ['Глагол', 'Когда'] as [string, string], faces: [['go', 'eat', '', '', '', ''], ['yesterday', '', '', '', '', '']] as [string[], string[]] };

const lesson = (extra = {}) =>
  buildLesson({ title: 'Travel', date: '2026-12-08', words: '', games: [], questions: '1. Where did you go?\n2. Who did you go with?', dice: custom, ...extra }, 3);

describe('lesson cards and dice', () => {
  it('stores questions and dice with the lesson and leaves out empty ones', () => {
    const l = lesson();
    expect(l.questions).toEqual(['Where did you go?', 'Who did you go with?']);
    expect(l.dice?.mode).toBe('custom');
    const empty = buildLesson({ title: 'x', date: '2026-12-08', words: '', games: [], questions: ' ', dice: { mode: 'none' } }, 1);
    expect(empty.questions).toBeUndefined();
    expect(empty.dice).toBeUndefined();
  });

  it('keeps them through editing', () => {
    const l = lesson();
    const input = lessonToInput(l);
    expect(input.questions).toBe('Where did you go?\nWho did you go with?');
    expect(applyLessonEdits(l, { ...input, dice: { mode: 'who-how' } }).dice).toEqual({ mode: 'who-how' });
  });

  it('adds questions from the page tasks to the deck', () => {
    const l = lesson({ pages: [{ id: 'p', task: 'Read the text and answer:\n1. Where was Anna?\n2. Did she like it?' }] });
    expect(lessonDeck(l)!.questions).toEqual(['Where did you go?', 'Who did you go with?', 'Where was Anna?', 'Did she like it?']);
    expect(lessonDeck(lesson({ questions: '', pages: [{ id: 'p', task: 'Where was Anna?' }] }))!.questions).toEqual(['Where was Anna?']);
  });

  it('turns them into a deck and dice for the games page', () => {
    const l = lesson();
    expect(lessonDeck(l)).toMatchObject({ title: 'Урок 3 · Travel', questions: l.questions });
    expect(lessonDiceMode(l)?.dice[0]).toMatchObject({ name: 'Глагол' });
    expect(lessonDecks([l])).toHaveLength(1);
    expect(lessonDiceModes([l])).toHaveLength(1);
    expect(lessonDiceModes([lesson({ dice: { mode: 'who-how' } })])).toEqual([]); // ready modes are on the page already
    expect(lessonDiceMode(lesson({ dice: { mode: 'who-how' } }))?.title).toBe('Урок 3: Кто + Как');
  });

  it('the form saves questions and own dice', () => {
    const onSave = vi.fn();
    render(<LessonForm onSave={onSave} onCancel={vi.fn()} />);
    fireEvent.change(screen.getByPlaceholderText(/например, Past simple/), { target: { value: 'Travel' } });
    fireEvent.change(screen.getByLabelText(/Вопросы для карточек/), { target: { value: 'Where did you go?' } });
    fireEvent.change(screen.getByLabelText('Кубики на уроке'), { target: { value: 'custom' } });
    fireEvent.change(screen.getByLabelText('Кубик 1, грань 1'), { target: { value: 'go' } });
    fireEvent.change(screen.getByLabelText('Кубик 2, грань 3'), { target: { value: 'tomorrow' } });
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить урок' }));
    const input = onSave.mock.calls[0][0];
    expect(input.questions).toBe('Where did you go?');
    expect(input.dice).toMatchObject({ mode: 'custom', faces: [['go', '', '', '', '', ''], ['', '', 'tomorrow', '', '', '']] });
    expect(input.games).toEqual(expect.arrayContaining(['cards', 'dice']));
  });

  it('a lesson page plays only the lesson deck and dice', () => {
    vi.useFakeTimers();
    const l = lesson();
    render(<QuestionCards decks={[lessonDeck(l)!]} only />);
    expect(screen.queryByText(/Свои вопросы/)).not.toBeInTheDocument();
    expect(screen.getByText('В колоде 2 карты')).toBeInTheDocument();
    render(<DiceGame items={[]} modes={[lessonDiceMode(l)!]} only random={() => 0} />);
    expect(screen.queryByText(/Свои кубики/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Бросить первый кубик/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    fireEvent.click(screen.getByRole('button', { name: /Бросить второй кубик/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    expect(screen.getByText('go · yesterday')).toBeInTheDocument();
  });

  it('the games page offers lesson decks first, then the ready ones', () => {
    render(<QuestionCards decks={[lessonDeck(lesson())!]} />);
    expect(screen.getByRole('button', { name: /Урок 3 · Travel/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /My last holiday/ })).toBeInTheDocument();
    expect(screen.getByText('В колоде 2 карты')).toBeInTheDocument();
  });
});
