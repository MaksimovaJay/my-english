'use client';

import { useMemo, useState } from 'react';
import { NOUN_CASES, NounCase, SUFFIX_NOUNS, endingChoices, nounEnding, nounForm } from '@/lib/learning/turkishForms';
import { recordGameCorrect } from '@/lib/learning/daily';
import { ListenButton } from '@/components/shared/ListenButton';
import { cn } from '@/lib/utils';

const CASES = Object.keys(NOUN_CASES) as NounCase[];
const primary = 'rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-2 text-sm font-medium text-white shadow-md shadow-pink-500/20 hover:brightness-110';

/** «Окончания»: pick the right Turkish ending (-de / -da / -te / -ta …) for a word. */
export function SuffixGame({ random = Math.random }: { random?: () => number }) {
  const [only, setOnly] = useState<NounCase | 'all'>('all');
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const task = useMemo(() => {
    const noun = SUFFIX_NOUNS[Math.floor(random() * SUFFIX_NOUNS.length)];
    const kind = only === 'all' ? CASES[Math.floor(random() * CASES.length)] : only;
    return { noun, kind, right: nounEnding(noun, kind), choices: endingChoices(noun, kind) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, only, random]);

  const done = picked !== null;
  const correct = picked === task.right;
  const form = nounForm(task.noun, task.kind);

  function pick(ending: string) {
    if (done) return;
    setPicked(ending);
    const ok = ending === task.right;
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    if (ok) recordGameCorrect();
  }

  function next() {
    setPicked(null);
    setRound((r) => r + 1);
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Какие окончания">
        {(['all', ...CASES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={only === c}
            className={cn('rounded-full border px-3 py-1 text-xs', only === c && 'border-transparent bg-violet-600 text-white')}
            onClick={() => { setOnly(c); next(); }}
          >
            {c === 'all' ? 'Все' : NOUN_CASES[c].label}
          </button>
        ))}
      </div>

      <p className="text-sm text-gray-500">{task.noun.ru} → <strong>{NOUN_CASES[task.kind].label}</strong></p>
      <p lang="tr" className="text-3xl font-bold">
        {task.noun.tr}
        <span className={cn('ml-0.5 rounded px-1', !done && 'border-b-2 border-dashed border-violet-400 text-violet-400', done && (correct ? 'text-green-600' : 'text-red-600'))}>
          {done ? `+${picked}` : '+ ?'}
        </span>
      </p>

      <div className="flex flex-wrap justify-center gap-2" lang="tr">
        {task.choices.map((e) => (
          <button
            key={e}
            type="button"
            disabled={done}
            className={cn(
              'min-w-16 rounded-xl border-2 px-4 py-2 text-lg font-semibold',
              done && e === task.right && 'border-green-500 bg-green-50 text-green-900 dark:bg-green-950/40 dark:text-green-200',
              done && e === picked && e !== task.right && 'border-red-400 opacity-60',
              !done && 'hover:border-pink-400',
            )}
            onClick={() => pick(e)}
          >
            -{e}
          </button>
        ))}
      </div>

      <div className="min-h-16" aria-live="polite">
        {done && (
          <div className="flex flex-col items-center gap-1">
            <p className={correct ? 'text-green-600' : 'text-red-600'}>
              {correct ? '✅ Верно!' : '❌ Не так.'} <strong lang="tr">{form}</strong> <ListenButton text={form} />
            </p>
            <p className="text-xs text-gray-500">💡 {NOUN_CASES[task.kind].hint}</p>
            {task.noun.soft && form.startsWith(task.noun.soft) && task.noun.soft !== task.noun.tr && (
              <p className="text-xs text-gray-500">Перед гласной {task.noun.tr} → {task.noun.soft}-</p>
            )}
          </div>
        )}
      </div>

      {done && <button type="button" className={primary} onClick={next}>Дальше →</button>}
      <p className="text-xs text-gray-500">Верно: {score.right} из {score.total}</p>
    </div>
  );
}
