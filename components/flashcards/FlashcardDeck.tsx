'use client';

import { useState } from 'react';
import { VocabItem } from '@/types/models';
import { updateReviewState } from '@/lib/learning/review';
import { Flashcard } from './Flashcard';
import { useSettingsStore } from '@/lib/storage/settingsStore';
import { cn } from '@/lib/utils';
import { useLang } from '@/lib/learning/language';

interface FlashcardDeckProps {
  items: VocabItem[];
  onUpdateItem: (item: VocabItem) => void;
}

export function FlashcardDeck({ items, onUpdateItem }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  // Cards answered «Не знаю» come back once more at the end of this session.
  const [retry, setRetry] = useState<VocabItem[]>([]);
  // Words sent away with «Next» this session stay in the queue (so positions don't shift);
  // ones marked earlier are left out of flashcards altogether.
  const [masteredNow, setMasteredNow] = useState<Set<string>>(new Set());
  const [lastMastered, setLastMastered] = useState<{ item: VocabItem; index: number } | null>(null);
  const deck = items.filter((i) => !i.review.mastered || masteredNow.has(i.id));
  const queue = [...deck, ...retry];
  const [direction, setDirection] = useState<'en-ru' | 'ru-en'>('en-ru');
  const { flag } = useLang();
  const [patches, setPatches] = useState<Record<string, Partial<VocabItem>>>({});

  const undo = lastMastered && (
    <button
      type="button"
      className="text-xs text-violet-600 underline dark:text-pink-300"
      onClick={() => {
        onUpdateItem(lastMastered.item);
        setIndex(lastMastered.index);
        setLastMastered(null);
      }}
    >
      ↩ Вернуть «{lastMastered.item.english}» в изучение
    </button>
  );

  if (deck.length === 0 && retry.length === 0) {
    return <p className="text-sm text-gray-500">{items.length > 0 ? 'Все слова здесь уже выучены на 100% 🎉' : 'Здесь пока нет карточек.'}</p>;
  }
  if (index >= queue.length) {
    return (
      <div className="flex flex-col items-center gap-2">
        <p className="text-lg font-medium">На сегодня всё! 🎉</p>
        {undo}
      </div>
    );
  }

  // A translation typed in on the card is kept for this session too (the queue may be a snapshot).
  const current = { ...queue[index], ...patches[queue[index].id] };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        <button
          className={cn('rounded-full border px-3 py-1 text-xs', direction === 'en-ru' && 'bg-gradient-to-r from-violet-600 to-pink-500 shadow-md shadow-pink-500/20 hover:brightness-110 text-white')}
          onClick={() => setDirection('en-ru')}
        >
          {flag} → 🇷🇺
        </button>
        <button
          className={cn('rounded-full border px-3 py-1 text-xs', direction === 'ru-en' && 'bg-gradient-to-r from-violet-600 to-pink-500 shadow-md shadow-pink-500/20 hover:brightness-110 text-white')}
          onClick={() => setDirection('ru-en')}
        >
          🇷🇺 → {flag}
        </button>
      </div>
      <Flashcard
        item={current}
        direction={direction}
        onSaveExampleTranslation={(exampleTranslation) => {
          setPatches((p) => ({ ...p, [current.id]: { exampleTranslation } }));
          onUpdateItem({ ...current, exampleTranslation });
        }}
        onOutcome={(outcome) => {
          const updated = { ...current, review: updateReviewState(current.review, outcome) };
          onUpdateItem(updated);
          if (outcome === 'again') setRetry((r) => [...r, updated]);
          if (outcome === 'mastered') {
            setMasteredNow((s) => new Set(s).add(current.id));
            setLastMastered({ item: current, index });
          } else {
            setLastMastered(null);
          }
          useSettingsStore.getState().bumpDaily('reviewed');
          setIndex((i) => i + 1);
        }}
      />
      <p className="text-xs text-gray-400">{index + 1} / {queue.length}</p>
      {undo}
    </div>
  );
}
