import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { QuestionCards } from './QuestionCards';
import { DiceGame, ROLL_MS } from './DiceGame';
import { useSettingsStore } from '@/lib/storage/settingsStore';
import { createInitialReviewState } from '@/lib/learning/review';
import { CUSTOM_DECK_KEY } from '@/lib/learning/questionCards';

beforeEach(() => {
  window.localStorage.clear();
  useSettingsStore.setState({ bests: {}, daily: null });
});
afterEach(() => vi.useRealTimers());

describe('QuestionCards', () => {
  it('draws cards from the deck, goes back and runs out', () => {
    const { container } = render(<QuestionCards random={() => 0} />);
    expect(screen.getByText('Нажмите на колоду, чтобы взять карту')).toBeInTheDocument();
    expect(screen.getByText('В колоде 18 карт')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Взять карту' }));
    expect(screen.getByText('Карта 1 из 18')).toBeInTheDocument();
    const first = container.querySelector('.animate-card-flip p')!.textContent;
    fireEvent.click(screen.getByRole('button', { name: /Следующая карта/ }));
    expect(container.querySelector('.animate-card-flip p')!.textContent).not.toBe(first);
    fireEvent.click(screen.getByRole('button', { name: /Назад/ }));
    expect(container.querySelector('.animate-card-flip p')!.textContent).toBe(first);
    for (let i = 0; i < 17; i++) fireEvent.click(screen.getByRole('button', { name: /Следующая карта/ }));
    expect(screen.getByText(/Все карты разыграны/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Перетасовать/ }));
    expect(screen.getByText('В колоде 18 карт')).toBeInTheDocument();
  });

  it('plays a deck of your own questions', () => {
    render(<QuestionCards />);
    fireEvent.click(screen.getByRole('button', { name: /Свои вопросы/ }));
    fireEvent.change(screen.getByLabelText(/по одному на строку/), { target: { value: '1. What is your name?\n2. Where do you live?' } });
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить колоду' }));
    expect(window.localStorage.getItem(CUSTOM_DECK_KEY)).toContain('What is your name?');
    expect(screen.getByText('В колоде 2 карты')).toBeInTheDocument();
  });
});

describe('DiceGame', () => {
  const items = [{ id: 'w', english: 'ice-cream', translation: 'мороженое', category: 'x', tags: [], dateAdded: '2026-12-08', review: createInitialReviewState() }];

  it('rolls who, then how, and shows the task with a hint', () => {
    vi.useFakeTimers();
    render(<DiceGame items={items} random={() => 0} />);
    fireEvent.click(screen.getByRole('button', { name: /Бросить первый кубик/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    expect(screen.getByText('She')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Бросить второй кубик/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    fireEvent.click(screen.getByRole('button', { name: /из темы/ }));
    expect(screen.getByText('Составьте предложение:')).toBeInTheDocument();
    expect(screen.getByText(/She · Настоящее/)).toHaveTextContent('ice-cream');
    fireEvent.click(screen.getByRole('button', { name: /Подсказка/ }));
    expect(screen.getByText('She likes ice-cream.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Следующий ход/ }));
    expect(screen.getByText('Предложений: 1')).toBeInTheDocument();
    expect(useSettingsStore.getState().daily?.gameCorrect).toBe(1);
  });

  it('plays your own dice, skipping empty faces', () => {
    vi.useFakeTimers();
    render(<DiceGame items={[]} random={() => 0.99} />);
    fireEvent.click(screen.getByRole('button', { name: /Свои кубики/ }));
    fireEvent.change(screen.getByLabelText('Кубик 1, грань 1'), { target: { value: 'run' } });
    fireEvent.change(screen.getByLabelText('Кубик 2, грань 2'), { target: { value: 'yesterday' } });
    fireEvent.click(screen.getByRole('button', { name: 'Играть' }));
    fireEvent.click(screen.getByRole('button', { name: /Бросить первый кубик/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    fireEvent.click(screen.getByRole('button', { name: /Бросить второй кубик/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    expect(screen.getByText('run · yesterday')).toBeInTheDocument();
  });
});
