'use client';

import { profileKey } from '@/lib/profile';
import { useEffect, useMemo, useState } from 'react';
import { ListenButton } from '@/components/shared/ListenButton';
import { CUSTOM_DECK_ID, CUSTOM_DECK_KEY, QUESTION_DECKS, QuestionDeck, deckOrder, parseQuestions } from '@/lib/learning/questionCards';
import { cn, pluralRu } from '@/lib/utils';

const btn = 'rounded-full border px-4 py-1.5 text-sm hover:bg-violet-50 disabled:opacity-40 dark:hover:bg-violet-500/15';

/** The back of a card: violet–pink with a dotted pattern and a «?» in the middle. */
function CardBack({ className }: { className?: string }) {
  return (
    <div className={cn('absolute inset-0 rounded-2xl border-4 border-white bg-gradient-to-br from-violet-600 to-pink-500 shadow-lg dark:border-violet-200/80', className)}>
      <div
        className="absolute inset-3 flex items-center justify-center rounded-xl border-2 border-white/50"
        style={{ backgroundImage: 'radial-gradient(rgb(255 255 255 / 0.22) 1.5px, transparent 1.5px)', backgroundSize: '14px 14px' }}
      >
        <span className="flex h-16 w-16 rotate-45 items-center justify-center rounded-lg bg-white/25">
          <span className="-rotate-45 text-3xl font-black text-white">?</span>
        </span>
      </div>
    </div>
  );
}

interface QuestionCardsProps {
  random?: () => number;
  /** Decks from lessons: shown first. */
  decks?: QuestionDeck[];
  /** Only these decks (a lesson page): no ready decks, no «Свои вопросы». */
  only?: boolean;
}

/** «Карты-вопросы»: draw a card from the deck and answer the question out loud. */
export function QuestionCards({ random = Math.random, decks: extra = [], only = false }: QuestionCardsProps) {
  const allDecks = only ? extra : [...extra, ...QUESTION_DECKS];
  const [deckId, setDeckId] = useState(allDecks[0]?.id ?? CUSTOM_DECK_ID);
  const [customText, setCustomText] = useState('');
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [pos, setPos] = useState(-1); // index into order of the card on the table; -1 = none drawn yet

  useEffect(() => {
    const saved = window.localStorage.getItem(profileKey(CUSTOM_DECK_KEY)) ?? '';
    setCustomText(saved);
    setDraft(saved);
  }, []);

  const questions = useMemo(
    () => (deckId === CUSTOM_DECK_ID ? parseQuestions(customText) : (allDecks.find((d) => d.id === deckId)?.questions ?? [])),
    [deckId, customText],
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const order = useMemo(() => deckOrder(questions.length, random), [questions, random, shuffleKey]);

  const left = questions.length - (pos + 1);
  const current = pos >= 0 ? questions[order[pos]] : null;

  function chooseDeck(id: string) {
    setDeckId(id);
    setPos(-1);
    setEditing(id === CUSTOM_DECK_ID && parseQuestions(customText).length === 0);
  }

  function reshuffle() {
    setShuffleKey((k) => k + 1);
    setPos(-1);
  }

  function saveCustom() {
    window.localStorage.setItem(profileKey(CUSTOM_DECK_KEY), draft);
    setCustomText(draft);
    setEditing(false);
    setPos(-1);
  }

  return (
    <div>
      <div className={cn('mb-4 flex flex-wrap gap-2', only && allDecks.length < 2 && 'hidden')}>
        {allDecks.map((d) => (
          <button key={d.id} type="button" className={cn(btn, deckId === d.id && 'border-violet-500 bg-violet-50 dark:bg-violet-500/20')} onClick={() => chooseDeck(d.id)}>
            {d.emoji} {d.title}
          </button>
        ))}
        {!only && (
          <button type="button" className={cn(btn, deckId === CUSTOM_DECK_ID && 'border-violet-500 bg-violet-50 dark:bg-violet-500/20')} onClick={() => chooseDeck(CUSTOM_DECK_ID)}>
            ✏️ Свои вопросы
          </button>
        )}
        {deckId === CUSTOM_DECK_ID && !editing && (
          <button type="button" className="text-sm text-violet-600 underline dark:text-pink-300" onClick={() => setEditing(true)}>
            изменить
          </button>
        )}
      </div>

      {editing ? (
        <div className="card p-4">
          <label htmlFor="custom-questions" className="mb-2 block text-sm font-medium">Вопросы — по одному на строку (номера можно оставить)</label>
          <textarea
            id="custom-questions"
            rows={10}
            className="w-full rounded-lg border bg-transparent p-2 text-sm"
            placeholder={'Where were you on your last holiday?\nWas the weather hot or cold?'}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="mt-2 flex items-center gap-3">
            <button type="button" className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-1.5 text-sm text-white shadow-md shadow-pink-500/20 hover:brightness-110" onClick={saveCustom}>
              Сохранить колоду
            </button>
            <span className="text-sm opacity-70">Карт: {parseQuestions(draft).length}</span>
          </div>
        </div>
      ) : questions.length === 0 ? (
        <p className="opacity-70">В колоде пока нет вопросов.</p>
      ) : (
        <>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center">
            {/* the deck */}
            <button
              type="button"
              aria-label="Взять карту"
              disabled={left === 0}
              className="relative aspect-[3/2] w-full max-w-[16rem] shrink-0 disabled:cursor-default"
              onClick={() => setPos((p) => p + 1)}
            >
              {left > 0 ? (
                <>
                  {left > 2 && <CardBack className="translate-x-1.5 translate-y-3 opacity-70" />}
                  {left > 1 && <CardBack className="translate-x-0.5 translate-y-1.5 opacity-85" />}
                  <CardBack className="transition-transform hover:-translate-y-1" />
                  <span className="absolute -right-2 -top-2 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-violet-700 shadow dark:bg-violet-950 dark:text-pink-200">
                    {left}
                  </span>
                </>
              ) : (
                <span className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-dashed text-sm opacity-60">Колода пуста</span>
              )}
            </button>

            {/* the card on the table */}
            <div className="relative aspect-[3/2] w-full max-w-[22rem]">
              {current ? (
                <div key={pos} className="animate-card-flip absolute inset-0 flex flex-col rounded-2xl border-4 border-violet-200 bg-white p-4 text-gray-900 shadow-xl dark:border-pink-300/60">
                  <div className="flex items-center justify-between text-xs font-bold text-violet-500">
                    <span>#{pos + 1}</span>
                    <ListenButton text={current} />
                  </div>
                  <p className="flex flex-1 items-center justify-center text-center text-xl font-semibold leading-snug sm:text-2xl">{current}</p>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-dashed p-4 text-center text-sm opacity-70">
                  Нажмите на колоду, чтобы взять карту
                </div>
              )}
            </div>
          </div>

          <p className="mt-4 text-center text-sm opacity-70">
            {left === 0
              ? 'Все карты разыграны 🎉 Перетасуйте, чтобы начать заново.'
              : pos < 0
                ? `В колоде ${questions.length} ${pluralRu(questions.length, ['карта', 'карты', 'карт'])}`
                : `Карта ${pos + 1} из ${questions.length}`}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button type="button" className={btn} onClick={reshuffle}>🔀 Перетасовать</button>
            <button type="button" className={btn} disabled={pos < 0} onClick={() => setPos((p) => p - 1)}>↩️ Назад</button>
            <button
              type="button"
              className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-1.5 text-sm text-white shadow-md shadow-pink-500/20 hover:brightness-110 disabled:opacity-40"
              disabled={left === 0}
              onClick={() => setPos((p) => p + 1)}
            >
              🃏 Следующая карта
            </button>
          </div>
        </>
      )}
    </div>
  );
}
