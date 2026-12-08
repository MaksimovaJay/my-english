import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { SuffixGame } from './SuffixGame';
import { TurkishDice } from './TurkishDice';
import { ROLL_MS } from './DiceGame';
import { turkishLevel2Words } from '@/lib/seed/turkishLevel2';

describe('«Окончания»', () => {
  it('asks for an ending and shows the whole word after the answer', () => {
    // random 0 → first noun (ev), first case (plural) → -ler
    render(<SuffixGame random={() => 0} />);
    expect(screen.getByText('ev')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '-ler' }));
    expect(screen.getByText('✅ Верно!', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('evler')).toBeInTheDocument();
    expect(screen.getByText('Верно: 1 из 1')).toBeInTheDocument();
  });

  it('shows the right ending after a mistake', () => {
    render(<SuffixGame random={() => 0} />);
    fireEvent.click(screen.getByRole('button', { name: '-lar' }));
    expect(screen.getByText('❌ Не так.', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('Верно: 0 из 1')).toBeInTheDocument();
  });
});

describe('«Кубики спряжения»', () => {
  afterEach(() => vi.useRealTimers());

  it('rolls who and which tense, then checks the typed form', () => {
    vi.useFakeTimers();
    const verbs = turkishLevel2Words.filter((w) => w.english === 'gelmek');
    render(<TurkishDice items={verbs} random={() => 0} />);
    fireEvent.click(screen.getByRole('button', { name: /Бросить кубики/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    // die 1 → ben, die 2 → present
    expect(screen.getByText('ben (я)')).toBeInTheDocument();
    expect(screen.getByText('Сейчас (-iyor)')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Ваш ответ'), { target: { value: 'Ben geliyorum' } });
    fireEvent.click(screen.getByRole('button', { name: 'Проверить' }));
    expect(screen.getByText('✅ Верно!', { exact: false })).toBeInTheDocument();
  });

  it('shows the answer on request', () => {
    vi.useFakeTimers();
    render(<TurkishDice items={[]} random={() => 0.99} />);
    fireEvent.click(screen.getByRole('button', { name: /Бросить кубики/ }));
    act(() => vi.advanceTimersByTime(ROLL_MS));
    // die 1 → onlar, die 2 → can; no verbs among the words → basic verbs (last: çalışmak)
    fireEvent.click(screen.getByRole('button', { name: 'Показать ответ' }));
    expect(screen.getByText('Onlar çalışabilirler')).toBeInTheDocument();
  });
});
