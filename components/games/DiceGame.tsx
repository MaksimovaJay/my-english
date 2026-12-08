'use client';

import { profileKey } from '@/lib/profile';
import { useEffect, useRef, useState } from 'react';
import { VocabItem } from '@/types/models';
import {
  CUSTOM_DICE_KEY,
  CUSTOM_MODE_ID,
  DICE_MODES,
  DIE_FACES,
  DiceMode,
  Die,
  defaultCustomDice,
  diceHints,
  rollDie,
  rollFace,
} from '@/lib/learning/diceGame';
import { recordGameCorrect } from '@/lib/learning/daily';
import { cn } from '@/lib/utils';

export const ROLL_MS = 700;
const ROLL_TICK_MS = 90;

const btn = 'rounded-full border px-4 py-1.5 text-sm hover:bg-violet-50 disabled:opacity-40 dark:hover:bg-violet-500/15';
const primary = 'rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-2 text-sm font-medium text-white shadow-md shadow-pink-500/20 hover:brightness-110 disabled:opacity-40';

/** Cells of a 3×3 grid that hold a pip, for 1…6. */
const PIPS: number[][] = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];

export function DieFace({ value, rolling }: { value: number | null; rolling: boolean }) {
  return (
    <div
      className={cn(
        'grid h-24 w-24 grid-cols-3 grid-rows-3 gap-1 rounded-2xl border-2 border-violet-200 bg-white p-3 shadow-lg dark:border-pink-300/50',
        rolling && 'animate-dice-roll',
      )}
    >
      {value === null ? (
        <span className="col-span-3 row-span-3 flex items-center justify-center text-3xl font-black text-violet-300">?</span>
      ) : (
        Array.from({ length: 9 }, (_, cell) => (
          <span key={cell} className="flex items-center justify-center">
            {PIPS[value].includes(cell) && <span className="h-4 w-4 rounded-full bg-gradient-to-br from-violet-600 to-pink-500" />}
          </span>
        ))
      )}
    </div>
  );
}

function loadCustomDice(): [Die, Die] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(profileKey(CUSTOM_DICE_KEY)) ?? 'null');
    if (Array.isArray(saved) && saved.length === 2) return saved as [Die, Die];
  } catch {
    /* broken save → start over */
  }
  return defaultCustomDice();
}

interface DiceGameProps {
  items: VocabItem[];
  random?: () => number;
  /** Dice from lessons: shown first. */
  modes?: DiceMode[];
  /** Only these modes (a lesson page): no ready modes, no «Свои кубики». */
  only?: boolean;
}

/** «Кубики»: roll two dice, combine what came up (+ the teacher's word) into a sentence and say it. */
export function DiceGame({ items, random = Math.random, modes: extra = [], only = false }: DiceGameProps) {
  const allModes = only ? extra : [...extra, ...DICE_MODES];
  const [modeId, setModeId] = useState(allModes[0]?.id ?? CUSTOM_MODE_ID);
  const [customDice, setCustomDice] = useState<[Die, Die]>(defaultCustomDice);
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState<[number | null, number | null]>([null, null]);
  const [rolling, setRolling] = useState<[boolean, boolean]>([false, false]);
  const [word, setWord] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [said, setSaid] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => setCustomDice(loadCustomDice()), []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const isCustom = modeId === CUSTOM_MODE_ID;
  const mode = allModes.find((m) => m.id === modeId);
  const dice = isCustom ? customDice : mode!.dice;
  const customReady = customDice.every((d) => d.faces.some((f) => f.label.trim()));

  function chooseMode(id: string) {
    setModeId(id);
    setValues([null, null]);
    setShowHint(false);
    setEditing(id === CUSTOM_MODE_ID && !customDice.every((d) => d.faces.some((f) => f.label.trim())));
  }

  function roll(i: 0 | 1) {
    if (rolling[i]) return;
    setShowHint(false);
    setRolling((r) => (i === 0 ? [true, r[1]] : [r[0], true]));
    const set = (v: number) => setValues((vals) => (i === 0 ? [v, vals[1]] : [vals[0], v]));
    const tick = setInterval(() => set(rollDie(Math.random)), ROLL_TICK_MS);
    timers.current.push(
      setTimeout(() => {
        clearInterval(tick);
        set(rollFace(dice[i].faces, random));
        setRolling((r) => (i === 0 ? [false, r[1]] : [r[0], false]));
      }, ROLL_MS),
    );
    timers.current.push(tick as unknown as ReturnType<typeof setTimeout>);
  }

  function nextTurn() {
    setSaid((n) => n + 1);
    recordGameCorrect();
    setValues([null, null]);
    setWord('');
    setShowHint(false);
  }

  function randomWord() {
    const pool = items.filter((i) => i.english.trim());
    if (pool.length) setWord(pool[Math.floor(random() * pool.length)].english);
  }

  function editFace(d: 0 | 1, f: number, label: string) {
    setCustomDice((prev) => {
      const next = prev.map((die, di) =>
        di === d ? { ...die, faces: die.faces.map((face, fi) => (fi === f ? { label } : face)) } : die,
      ) as [Die, Die];
      window.localStorage.setItem(profileKey(CUSTOM_DICE_KEY), JSON.stringify(next));
      return next;
    });
  }

  function editName(d: 0 | 1, name: string) {
    setCustomDice((prev) => {
      const next = prev.map((die, di) => (di === d ? { ...die, name } : die)) as [Die, Die];
      window.localStorage.setItem(profileKey(CUSTOM_DICE_KEY), JSON.stringify(next));
      return next;
    });
  }

  const anyRolling = rolling[0] || rolling[1];
  const both = values[0] !== null && values[1] !== null && !anyRolling;
  const faceA = values[0] !== null ? dice[0].faces[values[0]] : null;
  const faceB = values[1] !== null ? dice[1].faces[values[1]] : null;
  const hints = both && faceA && faceB ? diceHints(faceA, faceB) : [];
  const nextDie: 0 | 1 | null = values[0] === null ? 0 : values[1] === null ? 1 : null;

  return (
    <div>
      <div className={cn('mb-3 flex flex-wrap gap-2', only && allModes.length < 2 && 'hidden')}>
        {allModes.map((m) => (
          <button key={m.id} type="button" className={cn(btn, modeId === m.id && 'border-violet-500 bg-violet-50 dark:bg-violet-500/20')} onClick={() => chooseMode(m.id)}>
            {m.emoji} {m.title}
          </button>
        ))}
        {!only && (
          <button type="button" className={cn(btn, isCustom && 'border-violet-500 bg-violet-50 dark:bg-violet-500/20')} onClick={() => chooseMode(CUSTOM_MODE_ID)}>
            ✏️ Свои кубики
          </button>
        )}
        {isCustom && !editing && (
          <button type="button" className="text-sm text-violet-600 underline dark:text-pink-300" onClick={() => setEditing(true)}>
            изменить
          </button>
        )}
      </div>
      <p className="mb-5 text-sm opacity-75">
        {isCustom ? 'Впишите свои 6 вариантов на каждый кубик — любые правила: темы, глаголы, времена, вопросы…' : mode!.rules}
      </p>

      {isCustom && editing ? (
        <div className="card p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {([0, 1] as const).map((d) => (
              <fieldset key={d} className="space-y-1.5">
                <input
                  aria-label={`Название кубика ${d + 1}`}
                  className="w-full rounded border bg-transparent px-2 py-1 text-sm font-semibold"
                  value={customDice[d].name}
                  onChange={(e) => editName(d, e.target.value)}
                />
                {Array.from({ length: DIE_FACES }, (_, f) => (
                  <div key={f} className="flex items-center gap-2">
                    <span className="w-5 text-center text-sm font-bold text-violet-500">{f + 1}</span>
                    <input
                      aria-label={`Кубик ${d + 1}, грань ${f + 1}`}
                      className="flex-1 rounded border bg-transparent px-2 py-1 text-sm"
                      value={customDice[d].faces[f]?.label ?? ''}
                      onChange={(e) => editFace(d, f, e.target.value)}
                    />
                  </div>
                ))}
              </fieldset>
            ))}
          </div>
          <button type="button" className={cn(primary, 'mt-4')} disabled={!customReady} onClick={() => setEditing(false)}>
            Играть
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-10">
            {([0, 1] as const).map((i) => {
              const f = values[i] !== null && !rolling[i] ? dice[i].faces[values[i]!] : null;
              return (
                <div key={i} className="flex w-40 flex-col items-center gap-2">
                  <span className="text-sm font-semibold uppercase tracking-wide opacity-70">{dice[i].name || `Кубик ${i + 1}`}</span>
                  <button type="button" aria-label={`Бросить кубик «${dice[i].name}»`} onClick={() => roll(i)} disabled={nextDie === 0 && i === 1}>
                    <DieFace value={values[i]} rolling={rolling[i]} />
                  </button>
                  <div className="min-h-[3.5rem] text-center" aria-live="polite">
                    {f && (
                      <>
                        <div className="text-xl font-bold text-gradient">{f.label || '—'}</div>
                        {f.note && <div className="text-xs opacity-70">{f.note}</div>}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-2 flex max-w-md flex-wrap items-center justify-center gap-2">
            <label htmlFor="teacher-word" className="text-sm opacity-80">Слово от преподавателя:</label>
            <input
              id="teacher-word"
              className="w-40 rounded border bg-transparent px-2 py-1 text-sm"
              placeholder="например, ice-cream"
              value={word}
              onChange={(e) => setWord(e.target.value)}
            />
            <button type="button" className={btn} onClick={randomWord} disabled={items.length === 0} title="Случайное слово из выбранной темы">
              🎲 из темы
            </button>
          </div>

          {both && faceA && faceB && (
            <div className="card mx-auto mt-5 max-w-md p-4 text-center">
              <p className="text-sm opacity-70">Составьте предложение:</p>
              <p className="mt-1 text-lg font-semibold">
                {faceA.label} · {faceB.label}
                {word.trim() && <> · <span className="text-pink-600 dark:text-pink-300">{word.trim()}</span></>}
              </p>
              {hints.length > 0 && (
                <div className="mt-3">
                  {showHint ? (
                    <ul className="space-y-1 text-sm">
                      {hints.map((h) => (
                        <li key={h} className="rounded bg-violet-50 px-2 py-1 dark:bg-violet-500/10">{h}</li>
                      ))}
                    </ul>
                  ) : (
                    <button type="button" className="text-sm text-violet-600 underline dark:text-pink-300" onClick={() => setShowHint(true)}>
                      💡 Подсказка
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {nextDie !== null ? (
              <button type="button" className={primary} disabled={anyRolling} onClick={() => roll(nextDie)}>
                🎲 Бросить {nextDie === 0 ? 'первый' : 'второй'} кубик
              </button>
            ) : (
              <>
                <button type="button" className={btn} disabled={anyRolling} onClick={() => { roll(0); roll(1); }}>
                  🔄 Перебросить
                </button>
                <button type="button" className={primary} disabled={anyRolling} onClick={nextTurn}>
                  ✅ Сказала! Следующий ход
                </button>
              </>
            )}
          </div>
          {said > 0 && <p className="mt-3 text-center text-sm opacity-70">Предложений: {said}</p>}
        </>
      )}
    </div>
  );
}
