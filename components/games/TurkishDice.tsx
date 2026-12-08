'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { VocabItem } from '@/types/models';
import { DieFace, ROLL_MS } from '@/components/games/DiceGame';
import { rollDie } from '@/lib/learning/diceGame';
import { PERSONS, PERSON_RU, TENSES, Tense, conjugate, isTurkishVerb } from '@/lib/learning/turkishForms';
import { isAnswerCorrect } from '@/lib/learning/checkAnswer';
import { recordGameCorrect } from '@/lib/learning/daily';
import { ListenButton } from '@/components/shared/ListenButton';
import { cn } from '@/lib/utils';

const TENSE_FACES = Object.keys(TENSES) as Tense[]; // six faces
const btn = 'rounded-full border px-4 py-1.5 text-sm hover:bg-violet-50 disabled:opacity-40 dark:hover:bg-violet-500/15';
const primary = 'rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-2 text-sm font-medium text-white shadow-md shadow-pink-500/20 hover:brightness-110 disabled:opacity-40';

/** Fallback verbs when the chosen words have none. */
const BASIC_VERBS: { english: string; translation: string }[] = [
  { english: 'gelmek', translation: 'приходить' }, { english: 'gitmek', translation: 'идти / ехать' },
  { english: 'yapmak', translation: 'делать' }, { english: 'okumak', translation: 'читать' },
  { english: 'içmek', translation: 'пить' }, { english: 'çalışmak', translation: 'работать' },
];

/**
 * «Кубики спряжения»: die 1 — who (ben … onlar), die 2 — how (now / not / ? / past / future / can),
 * plus a verb. Say or type the form, then check it.
 */
export function TurkishDice({ items, random = Math.random }: { items: VocabItem[]; random?: () => number }) {
  const verbs = useMemo(() => {
    const found = items.filter((i) => isTurkishVerb(i.english));
    return found.length > 0 ? found : BASIC_VERBS;
  }, [items]);
  const [faces, setFaces] = useState<[number, number] | null>(null);
  const [verb, setVerb] = useState(verbs[0]);
  const [rolling, setRolling] = useState(false);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<'right' | 'wrong' | 'shown' | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  function roll() {
    if (rolling) return;
    setRolling(true);
    setResult(null);
    setTyped('');
    timer.current = setTimeout(() => {
      setFaces([rollDie(random), rollDie(random)]);
      setVerb(verbs[Math.floor(random() * verbs.length)]);
      setRolling(false);
    }, ROLL_MS);
  }

  const person = faces ? PERSONS[faces[0]] : null;
  const tense = faces ? TENSE_FACES[faces[1]] : null;
  const answer = person && tense ? conjugate(verb.english, person, tense) : '';
  const full = person && tense ? `${person === 'o' ? 'O' : person[0].toUpperCase() + person.slice(1)} ${answer}` : '';

  function check() {
    if (!answer) return;
    const ok = isAnswerCorrect(typed, [answer, full]);
    setResult(ok ? 'right' : 'wrong');
    if (ok) recordGameCorrect();
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="text-sm text-gray-500">Кубик 1 — кто, кубик 2 — какое время. Поставьте глагол в нужную форму.</p>
      <div className="flex gap-6">
        <div className="flex flex-col items-center gap-1">
          <DieFace value={faces && !rolling ? faces[0] : null} rolling={rolling} />
          <span className="text-sm font-semibold" lang="tr">{person && !rolling ? `${person} (${PERSON_RU[person]})` : 'Кто?'}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <DieFace value={faces && !rolling ? faces[1] : null} rolling={rolling} />
          <span className="text-sm font-semibold">{tense && !rolling ? TENSES[tense].label : 'Время?'}</span>
        </div>
      </div>

      <button type="button" className={primary} onClick={roll} disabled={rolling}>
        🎲 {faces ? 'Бросить ещё' : 'Бросить кубики'}
      </button>

      {faces && !rolling && person && tense && (
        <div className="card flex w-full max-w-md flex-col items-center gap-3 p-4">
          <p>
            Глагол: <strong lang="tr">{verb.english}</strong> <span className="text-gray-500">— {verb.translation}</span>
          </p>
          <form
            className="flex w-full gap-2"
            onSubmit={(e) => { e.preventDefault(); check(); }}
          >
            <input
              lang="tr"
              aria-label="Ваш ответ"
              className="flex-1 rounded-lg border bg-transparent px-3 py-2"
              placeholder={`${person} …`}
              value={typed}
              onChange={(e) => { setTyped(e.target.value); setResult(null); }}
            />
            <button type="submit" className={btn} disabled={!typed.trim()}>Проверить</button>
          </form>
          <div aria-live="polite" className="min-h-6">
            {result === 'right' && <p className="text-green-600">✅ Верно! <strong lang="tr">{full}</strong> <ListenButton text={full} /></p>}
            {(result === 'wrong' || result === 'shown') && (
              <p className={cn(result === 'wrong' && 'text-red-600')}>
                {result === 'wrong' ? '❌ Правильно: ' : 'Ответ: '}<strong lang="tr">{full}</strong> <ListenButton text={full} />
              </p>
            )}
          </div>
          {result !== 'right' && result !== 'shown' && (
            <button type="button" className="text-sm text-violet-600 underline" onClick={() => setResult('shown')}>Показать ответ</button>
          )}
          <p className="text-xs text-gray-500">💡 {TENSES[tense].hint}</p>
        </div>
      )}
    </div>
  );
}
