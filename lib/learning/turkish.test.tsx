import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import TopicsPage from '@/app/topics/page';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import { LetterGuess } from '@/components/games/LetterGuess';
import { useWordsStore } from '@/lib/storage/wordsStore';
import { usePhrasesStore } from '@/lib/storage/phrasesStore';
import { useGrammarStore } from '@/lib/storage/grammarStore';
import { useTopicsStore } from '@/lib/storage/topicsStore';
import { mergeSeed } from '@/lib/seed/mergeSeed';
import * as level1 from '@/lib/seed/turkish';
import * as level2 from '@/lib/seed/turkishLevel2';
import * as level3 from '@/lib/seed/turkishLevel3';

const TURKISH_TOPICS = [...level1.TURKISH_TOPICS, ...level2.TURKISH_LEVEL2_TOPICS, ...level3.TURKISH_LEVEL3_TOPICS];
const turkishWords = [...level1.turkishWords, ...level2.turkishLevel2Words, ...level3.turkishLevel3Words];
const turkishPhrases = [...level1.turkishPhrases, ...level2.turkishLevel2Phrases, ...level3.turkishLevel3Phrases];
const turkishGrammar = [...level1.turkishGrammar, ...level2.turkishLevel2Grammar, ...level3.turkishLevel3Grammar];
import { LANG_KEY, lowerFor, useLanguageStore } from './language';
import { isAnswerCorrect } from './checkAnswer';
import { isWordSolved, maskWord } from './games';
import { isSpokenMatch } from '@/lib/pronunciation/recognize';
import { VocabItem } from '@/types/models';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe('Turkish course seed', () => {
  const topicIds = new Set(TURKISH_TOPICS.map((t) => t.id));

  it('keeps every Turkish topic marked as Turkish', () => {
    expect(TURKISH_TOPICS.every((t) => t.lang === 'tr')).toBe(true);
  });

  it('puts every word, phrase and rule into a Turkish topic, with unique ids', () => {
    const items = [...turkishWords, ...turkishPhrases];
    expect(items.filter((i) => !topicIds.has(i.category)).map((i) => i.id)).toEqual([]);
    expect(turkishGrammar.filter((g) => !topicIds.has(g.topicId!)).map((g) => g.id)).toEqual([]);
    const ids = [...items, ...turkishGrammar].map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(items.every((i) => i.translation.trim().length > 0)).toBe(true);
  });

  it('puts every course topic into a level', () => {
    expect(level1.TURKISH_TOPICS.filter((t) => t.id !== 'tr-my-words').every((t) => t.level === 1)).toBe(true);
    expect(level2.TURKISH_LEVEL2_TOPICS.every((t) => t.level === 2)).toBe(true);
    expect(level3.TURKISH_LEVEL3_TOPICS.every((t) => t.level === 3)).toBe(true);
  });

  it('has a right answer inside every choice exercise', () => {
    for (const g of turkishGrammar) for (const ex of g.practiceExercises ?? []) {
      if (ex.type !== 'multiple-choice') continue;
      for (const item of ex.items) expect(item.options[item.correctIndex], `${g.id}: ${item.question}`).toBeDefined();
    }
  });

  it('teaches each course topic with words and a rule', () => {
    for (const t of TURKISH_TOPICS.filter((t) => t.id !== 'tr-my-words')) {
      expect(turkishGrammar.some((g) => g.topicId === t.id), t.id).toBe(true);
      expect([...turkishWords, ...turkishPhrases].some((i) => i.category === t.id), t.id).toBe(true);
    }
  });
});

describe('Turkish letters', () => {
  it('lower-cases I / İ the Turkish way', () => {
    expect(lowerFor('IŞIK', 'tr')).toBe('ışık');
    expect(lowerFor('İSTANBUL', 'tr')).toBe('istanbul');
    expect(lowerFor('I like it', 'en')).toBe('i like it');
  });

  it('checks typed answers with Turkish letters', () => {
    expect(isAnswerCorrect('İyi akşamlar', ['iyi akşamlar'])).toBe(true);
    expect(isAnswerCorrect('Işık', ['ışık'])).toBe(true);
    expect(isAnswerCorrect('I was hungry.', ['i was hungry'])).toBe(true);
  });

  it('masks and solves words with ç ğ ı ö ş ü', () => {
    expect(maskWord('çiçek', new Set(['ç']))).toBe('ç _ ç _ _');
    expect(isWordSolved('günaydın', new Set(['g', 'ü', 'n', 'a', 'y', 'd', 'ı']))).toBe(true);
    expect(isWordSolved('günaydın', new Set(['g', 'u', 'n', 'a', 'y', 'd', 'i']))).toBe(false);
  });

  it('matches Turkish speech', () => {
    expect(isSpokenMatch(['İyi günler'], 'iyi günler!')).toBe(true);
  });
});

describe('language switch', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useWordsStore.setState({ items: [], hydrated: true });
    usePhrasesStore.setState({ items: [], hydrated: true });
    useGrammarStore.setState({ items: [], hydrated: true });
    useTopicsStore.setState({ items: [], hydrated: true });
    useLanguageStore.setState({ lang: 'en' });
    mergeSeed();
  });
  afterEach(() => useLanguageStore.setState({ lang: 'en' }));

  it('switches the topics between English and Turkish and remembers the choice', () => {
    render(<><LanguageSwitch /><TopicsPage /></>);
    expect(screen.getByText('Дом и квартира')).toBeInTheDocument();
    expect(screen.queryByText('1. Алфавит и произношение')).not.toBeInTheDocument();

    fireEvent.click(within(screen.getByRole('group', { name: 'Язык' })).getByRole('button', { name: /Türkçe/ }));
    expect(window.localStorage.getItem(LANG_KEY)).toBe('tr');
    expect(screen.getByRole('heading', { name: 'Уровень 1 — самое начало' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Уровень 2 — первые разговоры' })).toBeInTheDocument();
    expect(screen.getByText('8. Сейчас делаю: -iyor')).toBeInTheDocument();
    expect(screen.getByText('1. Алфавит и произношение')).toBeInTheDocument();
    expect(screen.queryByText('Дом и квартира')).not.toBeInTheDocument();
  });

  it('creates a new topic in the language that is on', () => {
    useLanguageStore.setState({ lang: 'tr' });
    render(<TopicsPage />);
    fireEvent.click(screen.getByRole('button', { name: /Новая тема/ }));
    fireEvent.change(screen.getByLabelText('Название'), { target: { value: 'Еда' } });
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить' }));
    expect(useTopicsStore.getState().items.find((d) => d.title === 'Еда')).toMatchObject({ lang: 'tr' });
  });

  it('shows the Turkish alphabet in «Буквы»', () => {
    useLanguageStore.setState({ lang: 'tr' });
    const word: VocabItem = { ...turkishWords[0], english: 'şeker', translation: 'сахар' };
    render(<LetterGuess items={[word]} random={() => 0} />);
    for (const l of ['ç', 'ğ', 'ı', 'ö', 'ş', 'ü']) expect(screen.getByRole('button', { name: l })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'q' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'ş' }));
    expect(screen.getByLabelText('Слово').textContent).toMatch(/^ş/);
  });
});
