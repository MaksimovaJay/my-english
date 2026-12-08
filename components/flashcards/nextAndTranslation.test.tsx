import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Flashcard } from './Flashcard';
import { FlashcardDeck } from './FlashcardDeck';
import { createInitialReviewState, returnToStudy, updateReviewState } from '@/lib/learning/review';
import { getDueItems, getMistakeSorted } from '@/lib/learning/reviewQueue';
import { useSettingsStore } from '@/lib/storage/settingsStore';
import { VocabItem } from '@/types/models';
import { seedWords } from '@/lib/seed/words';
import { seedPhrases } from '@/lib/seed/phrases';
import { seedGrammarTopics } from '@/lib/seed/grammar';

const v = (id: string, english: string, extra: Partial<VocabItem> = {}): VocabItem => ({
  id, english, translation: `ru-${english}`, category: 'x', tags: [], dateAdded: '2026-12-08', review: createInitialReviewState(), ...extra,
});

beforeEach(() => {
  window.localStorage.clear();
  useSettingsStore.setState({ bests: {}, daily: null });
});

describe('«Next» — знаю на 100%', () => {
  it('takes the word out of review for good, and can be undone', () => {
    const state = updateReviewState({ ...createInitialReviewState(), mistakeCount: 2 }, 'mastered');
    expect(state).toMatchObject({ status: 'known', mastered: true, nextReviewDate: null });
    const item = v('a', 'lazy', { review: state });
    expect(getDueItems([item])).toEqual([]);
    expect(getMistakeSorted([item])).toEqual([]);
    const back = returnToStudy(state, new Date('2026-12-08T10:00:00'));
    expect(back).toMatchObject({ mastered: false, nextReviewDate: '2026-12-08' });
  });

  it('is available before the answer is shown', () => {
    const onOutcome = vi.fn();
    render(<Flashcard item={v('a', 'lazy')} direction="en-ru" onOutcome={onOutcome} />);
    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(onOutcome).toHaveBeenCalledWith('mastered');
  });

  it('moves on in the deck, skips words mastered earlier and offers to undo', () => {
    const onUpdate = vi.fn();
    const done = v('d', 'done', { review: updateReviewState(createInitialReviewState(), 'mastered') });
    render(<FlashcardDeck items={[v('a', 'lazy'), done, v('b', 'busy')]} onUpdateItem={onUpdate} />);
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(onUpdate.mock.calls[0][0].review.mastered).toBe(true);
    expect(screen.getByText('busy')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Вернуть «lazy»/ }));
    expect(onUpdate.mock.calls[1][0].review.mastered).toBeFalsy();
    expect(screen.getByText('lazy')).toBeInTheDocument();
  });
});

describe('перевод примера', () => {
  it('always shows the example with its translation', () => {
    render(<Flashcard item={v('a', 'lazy', { example: 'I was lazy yesterday.', exampleTranslation: 'Вчера я ленилась.' })} direction="en-ru" onOutcome={vi.fn()} />);
    fireEvent.click(screen.getByText(/показать ответ/i));
    expect(screen.getByText('Вчера я ленилась.')).toBeInTheDocument();
  });

  it('offers to translate or add a translation when there is none', () => {
    const onSave = vi.fn();
    render(<Flashcard item={v('a', 'lazy', { example: 'I was lazy yesterday.' })} direction="en-ru" onOutcome={vi.fn()} onSaveExampleTranslation={onSave} />);
    fireEvent.click(screen.getByText(/показать ответ/i));
    expect(screen.getByRole('link', { name: /Перевести/ })).toHaveAttribute('href', expect.stringContaining('I%20was%20lazy'));
    fireEvent.click(screen.getByRole('button', { name: /Добавить перевод/ }));
    fireEvent.change(screen.getByLabelText('Перевод примера'), { target: { value: 'Вчера я ленилась.' } });
    fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onSave).toHaveBeenCalledWith('Вчера я ленилась.');
    expect(screen.getByText('Вчера я ленилась.')).toBeInTheDocument();
  });
});

describe('seed', () => {
  it('every example in the seed has a translation', () => {
    [...seedWords, ...seedPhrases].filter((i) => i.example).forEach((i) => expect(i.exampleTranslation, i.english).toBeTruthy());
  });

  it('has the new holiday words and a full rule for every grammar topic', () => {
    const holiday = seedWords.filter((w) => w.category === 'holidays').map((w) => w.english);
    expect(holiday).toEqual(expect.arrayContaining(['prefer', 'mountains', 'sea', 'winter', 'what kind', 'usually', 'spend', 'favorite', 'would you like']));
    expect(new Set(seedWords.map((w) => w.id)).size).toBe(seedWords.length);
    seedGrammarTopics.forEach((g) => expect(g.explanation, g.id).toBeTruthy());
  });
});
