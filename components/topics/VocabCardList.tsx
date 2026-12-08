'use client';

import { useState } from 'react';
import { EyeOff, Eye, Pencil } from 'lucide-react';
import { VocabItem } from '@/types/models';
import { ListenButton } from '@/components/shared/ListenButton';
import { returnToStudy } from '@/lib/learning/review';

export function VocabCardList({ items, onEdit, onUpdate }: { items: VocabItem[]; onEdit?: (item: VocabItem) => void; onUpdate?: (item: VocabItem) => void }) {
  const [hidden, setHidden] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  function toggleHidden() {
    setHidden((h) => !h);
    setRevealed(new Set());
  }

  return (
    <div>
      <button
        type="button"
        className="mb-3 flex items-center gap-1 rounded-full border px-3 py-1 text-xs"
        onClick={toggleHidden}
      >
        {hidden ? <Eye size={14} /> : <EyeOff size={14} />}
        {hidden ? 'Показать перевод' : 'Скрыть перевод'}
      </button>
      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => {
          const showTranslation = !hidden || revealed.has(item.id);
          return (
            <li
              key={item.id}
              className="card cursor-pointer p-3 transition hover:border-pink-400"
              onClick={() => setRevealed((prev) => new Set(prev).add(item.id))}
            >
              <div className="flex items-center gap-1">
                <span className="font-semibold">{item.english}</span>
                <span onClick={(e) => e.stopPropagation()}>
                  <ListenButton text={item.english} />
                </span>
                {item.ruPronunciation && <span className="text-xs text-gray-500">[{item.ruPronunciation}]</span>}
                {item.review.mastered && (
                  <button
                    type="button"
                    title={onUpdate ? 'Вернуть в карточки' : undefined}
                    disabled={!onUpdate}
                    className="rounded-full bg-green-100 px-1.5 text-[10px] text-green-800 dark:bg-green-500/20 dark:text-green-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdate?.({ ...item, review: returnToStudy(item.review) });
                    }}
                  >
                    ✅ выучено{onUpdate && ' · вернуть'}
                  </button>
                )}
                {item.review.forgetting && <span className="rounded-full bg-amber-100 px-1.5 text-[10px] text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">🤔 забываю</span>}
                {onEdit && (
                  <button
                    type="button"
                    aria-label={`Изменить ${item.english}`}
                    className="ml-auto rounded-full p-1 text-gray-400 hover:text-violet-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(item);
                    }}
                  >
                    <Pencil size={14} />
                  </button>
                )}
              </div>
              {showTranslation ? (
                <p className="text-sm text-gray-700 dark:text-gray-300">{item.translation}</p>
              ) : (
                <p className="text-sm italic text-gray-400">нажмите, чтобы увидеть</p>
              )}
              {item.example && (
                <p className="mt-1 text-xs text-gray-500">
                  <span>{item.example}</span>
                  {showTranslation && item.exampleTranslation && <span> — {item.exampleTranslation}</span>}
                </p>
              )}
              {item.notes && <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">💡 {item.notes}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
