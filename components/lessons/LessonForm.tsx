'use client';

import { useEffect, useRef, useState } from 'react';
import { GameId, LessonDice, LessonPage } from '@/types/models';
import { DEFAULT_LESSON_GAMES, LessonInput, parseLessonWords } from '@/lib/learning/lessons';
import { parseQuestions } from '@/lib/learning/questionCards';
import { DICE_MODES, DIE_FACES } from '@/lib/learning/diceGame';
import { toISODate } from '@/lib/learning/date';
import { parseWordLines } from '@/lib/learning/homeworkWords';
import { findTaskMaterial, translateEnRu } from '@/lib/learning/taskWords';
import { LessonPagesEditor } from './LessonPagesEditor';
import { PRACTICE_MODES } from '@/components/topics/TopicPractice';

interface LessonFormProps {
  onSave: (input: LessonInput) => void;
  onCancel: () => void;
  compress?: (file: Blob) => Promise<string>;
  upload?: (dataUrl: string) => Promise<string>;
  /** Editing an existing lesson: its current values. */
  initial?: LessonInput;
  /** English of every word and phrase already studied: not offered again from the tasks. */
  knownEnglish?: string[];
  translate?: (text: string) => Promise<string | null>;
}

/** Something new found in the tasks, waiting for the teacher's check. */
interface Find {
  kind: 'word' | 'sentence';
  english: string;
  translation: string;
  checked: boolean;
  loading: boolean;
}

const field = 'rounded border bg-transparent px-2 py-1.5 font-normal';

/** Lesson games: the practice modes plus the two speaking games. */
const LESSON_GAMES: { id: GameId; label: string }[] = [...PRACTICE_MODES, { id: 'cards', label: '🃏 Карты-вопросы' }, { id: 'dice', label: '🎲 Кубики' }];

/** The teacher prepares (or edits) a lesson: name, description, textbook pages with tasks, words, conditions, rules and games. */
export function LessonForm({ onSave, onCancel, compress, upload, initial, knownEnglish = [], translate = translateEnRu }: LessonFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [date, setDate] = useState(initial?.date ?? toISODate(new Date()));
  const [description, setDescription] = useState(initial?.description ?? '');
  const [pages, setPages] = useState<LessonPage[]>(initial?.pages ?? []);
  const [words, setWords] = useState(initial?.words ?? '');
  const [conditions, setConditions] = useState(initial?.conditions ?? '');
  const [rules, setRules] = useState(initial?.rules ?? '');
  const [games, setGames] = useState<GameId[]>(initial?.games ?? DEFAULT_LESSON_GAMES);
  const [questions, setQuestions] = useState(initial?.questions ?? '');
  const [dice, setDice] = useState<LessonDice>(initial?.dice ?? { mode: 'none' });
  const [sentences, setSentences] = useState(initial?.sentences ?? '');
  const [ignored, setIgnored] = useState<string[]>(initial?.ignoredTaskWords ?? []);
  const [finds, setFinds] = useState<Find[]>([]);
  const [error, setError] = useState<string | null>(null);
  const parsed = parseLessonWords(words);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  /** New words and sentences in the tasks that are not in the base, in the lesson, or already offered. */
  function scanTasks(): Find[] {
    const skip = [
      ...knownEnglish,
      ...parsed.words.map((w) => w.english),
      ...parseWordLines(sentences).words.map((s) => s.english),
      ...ignored,
      ...finds.map((f) => f.english),
    ];
    const found = findTaskMaterial(pages.map((p) => p.task ?? ''), parseQuestions(questions), skip);
    const added = found.map((f) => ({ ...f, translation: '', checked: true, loading: true }));
    if (added.length === 0) return [];
    setFinds((prev) => [...prev, ...added]);
    // Translate a few at a time; the teacher can type over any of them.
    void (async () => {
      for (let i = 0; i < added.length; i += 3) {
        await Promise.all(
          added.slice(i, i + 3).map(async (f) => {
            const raw = await translate(f.english);
            const translation = raw && f.kind === 'word' ? raw.charAt(0).toLowerCase() + raw.slice(1).replace(/[.!]$/, '') : raw ?? '';
            if (!mounted.current) return;
            setFinds((prev) => prev.map((x) => (x.english === f.english && x.kind === f.kind ? { ...x, loading: false, translation: x.translation || translation } : x)));
          }),
        );
      }
    })();
    return added;
  }

  function patchFind(i: number, changes: Partial<Find>) {
    setFinds((prev) => prev.map((f, j) => (j === i ? { ...f, ...changes } : f)));
  }

  function toggleGame(id: GameId) {
    setGames((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // First everything new in the tasks is shown for a check; the next «Сохранить» adds what is ticked.
    if (scanTasks().length > 0) {
      setError('В заданиях есть новые слова и предложения — проверьте их ниже и нажмите «Сохранить» ещё раз.');
      return;
    }
    const accepted = finds.filter((f) => f.checked);
    if (accepted.some((f) => f.loading && !f.translation.trim())) {
      setError('Ещё перевожу — секунду.');
      return;
    }
    if (accepted.some((f) => !f.translation.trim())) {
      setError('Впишите перевод для отмеченных слов или снимите с них галочку.');
      return;
    }
    const line = (f: Find) => `${f.english} = ${f.translation.trim()}`;
    const allWords = [words.trim(), ...accepted.filter((f) => f.kind === 'word').map(line)].filter(Boolean).join('\n');
    const allSentences = [sentences.trim(), ...accepted.filter((f) => f.kind === 'sentence').map(line)].filter(Boolean).join('\n');
    const allIgnored = [...ignored, ...finds.filter((f) => !f.checked).map((f) => f.english.toLowerCase())];
    try {
      onSave({ title, date, description, pages, words: allWords, conditions, rules, games, questions, dice, sentences: allSentences, ignoredTaskWords: allIgnored });
      setWords(allWords);
      setSentences(allSentences);
      setIgnored(allIgnored);
      setFinds([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось сохранить.');
    }
  }

  return (
    <form onSubmit={submit} className="card mb-6 flex flex-col gap-4 p-4 text-sm">
      <h2 className="text-lg font-semibold">{initial ? '✏️ Изменить урок' : '🎓 Новый урок'}</h2>

      <div className="flex flex-wrap gap-3">
        <label className="flex min-w-48 flex-1 flex-col gap-1 font-medium">
          Название
          <input className={field} placeholder="например, Past simple: was / were" value={title} onChange={(e) => { setTitle(e.target.value); setError(null); }} />
        </label>
        <label className="flex flex-col gap-1 font-medium">
          Дата урока
          <input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>

      <label className="flex flex-col gap-1 font-medium">
        Описание
        <textarea className={`${field} min-h-16`} placeholder="о чём урок" value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>

      <div>
        <p className="font-medium">📖 Страницы учебника</p>
        <p className="mb-2 text-xs text-gray-500">Каждая страница — фото из учебника, а под ним ваше задание и ссылки. На уроке они открываются по одной, как книга.</p>
        <LessonPagesEditor pages={pages} onChange={setPages} compress={compress} upload={upload} />
      </div>

      <label className="flex flex-col gap-1 font-medium">
        📚 Слова
        <span className="text-xs font-normal text-gray-500">Одно слово на строку: слово = перевод. Можно добавить пример через «|»: lazy = ленивый | I was lazy yesterday. = Вчера я ленилась. Слова сразу попадают в изучение — в карточки, игры и «Повторение».</span>
        <textarea className={`${field} min-h-24`} placeholder={'noisy = шумный\nquiet = тихий'} autoCapitalize="none" value={words} onChange={(e) => setWords(e.target.value)} />
        {(parsed.words.length > 0 || parsed.skipped.length > 0) && (
          <span className="text-xs font-normal text-gray-500">
            Слов: {parsed.words.length}
            {parsed.skipped.length > 0 && <span className="text-amber-600"> · без перевода, не добавятся: {parsed.skipped.join(', ')}</span>}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1 font-medium">
        📋 Условия
        <textarea className={`${field} min-h-16`} placeholder="что делаем на уроке и в каком порядке" value={conditions} onChange={(e) => setConditions(e.target.value)} />
      </label>

      <label className="flex flex-col gap-1 font-medium">
        📖 Правила
        <textarea className={`${field} min-h-20`} placeholder="объяснение грамматики" value={rules} onChange={(e) => setRules(e.target.value)} />
      </label>

      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1 font-medium">🎮 Игры на уроке</legend>
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
          {LESSON_GAMES.map((m) => (
            <label key={m.id} className="flex items-center gap-2">
              <input type="checkbox" checked={games.includes(m.id)} onChange={() => toggleGame(m.id)} />
              {m.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1 font-medium">
        🃏 Вопросы для карточек
        <span className="text-xs font-normal text-gray-500">По одному на строку (номера можно оставить). Вопросы из заданий под страницами (строки со знаком «?») попадут в колоду сами. Колода появится в играх урока и в «Игры → Карты-вопросы».</span>
        <textarea className={`${field} min-h-24`} placeholder={'Where were you on your last holiday?\nWas the weather hot or cold?'} value={questions} onChange={(e) => {
          setQuestions(e.target.value);
          // Filling in questions means playing them: tick «Карты-вопросы» once.
          if (e.target.value.trim() && !questions.trim()) setGames((g) => (g.includes('cards') ? g : [...g, 'cards']));
        }} />
        {questions.trim() && <span className="text-xs font-normal text-gray-500">Карт: {parseQuestions(questions).length}</span>}
      </label>

      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-1 font-medium">
          🎲 Кубики
          <select aria-label="Кубики на уроке" className={field} value={dice.mode} onChange={(e) => {
            const mode = e.target.value;
            setDice((d) => ({ ...d, mode }));
            setGames((g) => (mode === 'none' ? g.filter((x) => x !== 'dice') : g.includes('dice') ? g : [...g, 'dice']));
          }}>
            <option value="none">Без кубиков</option>
            {DICE_MODES.map((m) => (
              <option key={m.id} value={m.id}>{m.emoji} {m.title}</option>
            ))}
            <option value="custom">✏️ Свои кубики</option>
          </select>
        </label>
        {dice.mode === 'custom' && (
          <div className="grid gap-3 sm:grid-cols-2">
            {([0, 1] as const).map((d) => (
              <fieldset key={d} className="flex flex-col gap-1">
                <input
                  aria-label={`Название кубика ${d + 1}`}
                  className={`${field} font-semibold`}
                  placeholder={d === 0 ? 'например, Кто' : 'например, Когда'}
                  value={dice.names?.[d] ?? ''}
                  onChange={(e) => setDice((x) => {
                    const names: [string, string] = [...(x.names ?? ['', ''])] as [string, string];
                    names[d] = e.target.value;
                    return { ...x, names };
                  })}
                />
                {Array.from({ length: DIE_FACES }, (_, f) => (
                  <div key={f} className="flex items-center gap-2">
                    <span className="w-4 text-center text-xs font-bold text-violet-500">{f + 1}</span>
                    <input
                      aria-label={`Кубик ${d + 1}, грань ${f + 1}`}
                      className={`${field} flex-1`}
                      value={dice.faces?.[d]?.[f] ?? ''}
                      onChange={(e) => setDice((x) => {
                        const faces = (x.faces ?? [[], []]).map((side) => Array.from({ length: DIE_FACES }, (_, n) => side[n] ?? '')) as [string[], string[]];
                        faces[d][f] = e.target.value;
                        return { ...x, faces };
                      })}
                    />
                  </div>
                ))}
              </fieldset>
            ))}
          </div>
        )}
      </div>

      <label className="flex flex-col gap-1 font-medium">
        💬 Предложения для изучения
        <span className="text-xs font-normal text-gray-500">По одному на строку: предложение = перевод. Попадут в «Собери предложение», «Скажи», «На слух» и «Повторение».</span>
        <textarea className={`${field} min-h-16`} placeholder={'Where was Anna last summer? = Где была Анна прошлым летом?'} value={sentences} onChange={(e) => setSentences(e.target.value)} />
      </label>

      {finds.length > 0 && (
        <section aria-label="Новое из заданий" className="rounded-xl border border-violet-300 bg-violet-50/60 p-3 dark:border-violet-500/40 dark:bg-violet-500/10">
          <h3 className="font-semibold">🔎 Новое из заданий</h3>
          <p className="mb-2 text-xs text-gray-600 dark:text-gray-300">
            Это добавится в урок и сразу в изучение. Поправьте перевод, если он неточный; снимите галочку с лишнего (имена, слова, которые уже знаете) — больше их не предложу.
          </p>
          {(['word', 'sentence'] as const).map((kind) =>
            finds.some((f) => f.kind === kind) ? (
              <div key={kind} className="mb-2">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-violet-700 dark:text-pink-300">{kind === 'word' ? 'Слова' : 'Предложения'}</p>
                <ul className="flex flex-col gap-1">
                  {finds.map((f, i) =>
                    f.kind === kind ? (
                      <li key={`${f.kind}-${f.english}`} className="flex flex-wrap items-center gap-2">
                        <input type="checkbox" aria-label={`Добавить «${f.english}»`} checked={f.checked} onChange={(e) => patchFind(i, { checked: e.target.checked })} />
                        <span className={kind === 'word' ? 'w-28 font-medium' : 'min-w-48 flex-1 font-medium'}>{f.english}</span>
                        <input
                          aria-label={`Перевод «${f.english}»`}
                          className={`${field} min-w-40 flex-1`}
                          placeholder={f.loading ? 'перевожу…' : 'перевод'}
                          disabled={!f.checked}
                          value={f.translation}
                          onChange={(e) => patchFind(i, { translation: e.target.value })}
                        />
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            ) : null,
          )}
        </section>
      )}

      {error && <p className="text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-2 font-semibold text-white shadow-md shadow-pink-500/20">
          {initial ? 'Сохранить изменения' : 'Сохранить урок'}
        </button>
        <button type="button" className="rounded-full border px-4 py-2" onClick={onCancel}>Отмена</button>
      </div>
    </form>
  );
}
