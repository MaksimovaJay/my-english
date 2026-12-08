'use client';

import { useState } from 'react';
import { VocabItem } from '@/types/models';
import { ReviewOutcome } from '@/lib/learning/review';
import { ListenButton } from '@/components/shared/ListenButton';

interface FlashcardProps {
  item: VocabItem;
  direction: 'en-ru' | 'ru-en';
  onOutcome: (outcome: ReviewOutcome) => void;
  /** Saves a translation typed in for an example that has none. */
  onSaveExampleTranslation?: (translation: string) => void;
}

export function translateUrl(text: string): string {
  return `https://translate.google.com/?sl=en&tl=ru&op=translate&text=${encodeURIComponent(text)}`;
}

export function Flashcard({ item, direction, onOutcome, onSaveExampleTranslation }: FlashcardProps) {
  const [revealed, setRevealed] = useState(false);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const [savedTranslation, setSavedTranslation] = useState<{ id: string; text: string } | null>(null);
  const front = direction === 'en-ru' ? item.english : item.translation;
  const exampleTranslation = item.exampleTranslation || (savedTranslation?.id === item.id ? savedTranslation.text : '');

  function handleOutcome(outcome: ReviewOutcome) {
    onOutcome(outcome);
    setRevealed(false);
    setAdding(false);
    setDraft('');
  }

  function saveTranslation() {
    const text = draft.trim();
    if (!text) return;
    onSaveExampleTranslation?.(text);
    setSavedTranslation({ id: item.id, text });
    setAdding(false);
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border p-8 text-center shadow-sm">
      <p className="text-2xl font-bold">{front}</p>
      {direction === 'en-ru' && <ListenButton text={item.english} />}
      {!revealed && (
        <button className="text-sm text-gray-500 underline" onClick={() => setRevealed(true)}>
          Показать ответ
        </button>
      )}
      {revealed && (
        <div className="flex flex-col items-center gap-1">
          {direction === 'en-ru' ? (
            <>
              {item.ipa && <p className="text-gray-500">{item.ipa}{item.ruPronunciation && ` · ${item.ruPronunciation}`}</p>}
              <p className="text-lg">{item.translation}</p>
            </>
          ) : (
            <>
              <p className="text-lg font-semibold">{item.english}</p>
              {item.ipa && <p className="text-gray-500">{item.ipa}</p>}
            </>
          )}
          {item.example && (
            <div className="mt-2 flex flex-col items-center gap-0.5">
              <p className="flex items-center gap-1 text-sm italic text-gray-500 dark:text-gray-400">
                {item.example}
                <ListenButton text={item.example} className="p-1" />
              </p>
              {exampleTranslation ? (
                <p className="text-sm text-violet-700 dark:text-pink-200">{exampleTranslation}</p>
              ) : adding ? (
                <form
                  className="mt-1 flex gap-1"
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveTranslation();
                  }}
                >
                  <input
                    aria-label="Перевод примера"
                    autoFocus
                    className="w-52 rounded border bg-transparent px-2 py-1 text-sm"
                    placeholder="Перевод предложения"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <button type="submit" className="rounded border px-2 text-sm">OK</button>
                </form>
              ) : (
                <p className="flex gap-3 text-xs">
                  <a className="text-violet-600 underline dark:text-pink-300" href={translateUrl(item.example)} target="_blank" rel="noreferrer">
                    🌐 Перевести
                  </a>
                  {onSaveExampleTranslation && (
                    <button type="button" className="text-violet-600 underline dark:text-pink-300" onClick={() => setAdding(true)}>
                      ✏️ Добавить перевод
                    </button>
                  )}
                </p>
              )}
            </div>
          )}
          {item.notes && <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">💡 {item.notes}</p>}
        </div>
      )}
      {revealed && (
        <div className="flex flex-wrap justify-center gap-2">
          <button className="rounded bg-red-100 px-3 py-1 text-sm text-red-700" onClick={() => handleOutcome('again')}>❌ Не знаю</button>
          <button className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-800" onClick={() => handleOutcome('forgetting')}>🤔 Знаю, но забываю</button>
          <button className="rounded bg-green-100 px-3 py-1 text-sm text-green-700" onClick={() => handleOutcome('know')}>✅ Знаю</button>
        </div>
      )}
      <button
        type="button"
        title="Знаю на 100% — убрать из карточек (слово останется в теме)"
        className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-pink-500/20 hover:brightness-110"
        onClick={() => handleOutcome('mastered')}
      >
        Next ⏭ <span className="font-normal opacity-90">знаю на 100%</span>
      </button>
    </div>
  );
}
