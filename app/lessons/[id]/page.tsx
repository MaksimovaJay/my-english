'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Pencil, Trash2 } from 'lucide-react';
import { Homework, SentenceOrderItem, VocabItem } from '@/types/models';
import { useLessonsStore } from '@/lib/storage/lessonsStore';
import { useWordsStore } from '@/lib/storage/wordsStore';
import { usePhrasesStore } from '@/lib/storage/phrasesStore';
import { useGrammarStore } from '@/lib/storage/grammarStore';
import { useTopicsStore } from '@/lib/storage/topicsStore';
import { applyLessonEdits, completeLesson, LessonInput, lessonDeletion, lessonPages, lessonToInput } from '@/lib/learning/lessons';
import { pluralRu } from '@/lib/utils';
import { LANGS } from '@/lib/learning/language';
import { createInitialReviewState } from '@/lib/learning/review';
import { isQuotaError, QUOTA_MESSAGE } from '@/lib/learning/images';
import { useTopics } from '@/components/topics/useTopicContents';
import { VocabCardList } from '@/components/topics/VocabCardList';
import { TopicPractice } from '@/components/topics/TopicPractice';
import { LessonBook } from '@/components/lessons/LessonBook';
import { LessonForm } from '@/components/lessons/LessonForm';
import { commitLessonStudy, studiedEnglish } from '@/components/lessons/commitLesson';
import { RichText } from '@/components/shared/RichText';
import { QuestionCards } from '@/components/games/QuestionCards';
import { DiceGame } from '@/components/games/DiceGame';
import { lessonDeck, lessonDiceMode } from '@/lib/learning/lessonGames';
import { HomeworkExercises } from '@/components/homework/HomeworkExercises';
import { BackLink } from '@/components/shared/BackLink';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="mb-2 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const lesson = useLessonsStore((s) => s.items.find((l) => l.id === id));
  const updateLesson = useLessonsStore((s) => s.update);
  const topics = useTopics();
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const router = useRouter();

  // Lesson words are not in the base yet: practice runs on temporary cards (answers here don't touch review).
  const practiceItems: VocabItem[] = useMemo(() => {
    if (!lesson) return [];
    const words = lesson.words.map((w, i) => ({
      id: `${lesson.id}-w${i}`, english: w.english, translation: w.translation, example: w.example, exampleTranslation: w.exampleTranslation, category: 'lesson', tags: [], dateAdded: lesson.date, review: createInitialReviewState(),
    }));
    const sentences = lesson.practice.exercises
      .filter((ex) => ex.type === 'sentence-order')
      .flatMap((ex) => ex.items as SentenceOrderItem[])
      .map((s, i) => ({
        id: `${lesson.id}-s${i}`, english: s.sentence, translation: s.translation ?? '', category: 'lesson', tags: [], dateAdded: lesson.date, review: createInitialReviewState(),
      }));
    const learned = (lesson.sentences ?? []).map((s, i) => ({
      id: `${lesson.id}-t${i}`, english: s.english, translation: s.translation, category: 'lesson', tags: [], dateAdded: lesson.date, review: createInitialReviewState(),
    }));
    return [...words, ...sentences, ...learned];
  }, [lesson]);

  if (!lesson) {
    return (
      <div>
        <BackLink href="/lessons" label="Ко всем урокам" />
        <p className="text-sm text-gray-500">Урок не найден.</p>
      </div>
    );
  }

  function save(next: typeof lesson) {
    try {
      updateLesson(next!);
      setError(null);
    } catch (err) {
      setError(isQuotaError(err) ? QUOTA_MESSAGE : 'Не удалось сохранить.');
    }
  }

  function finish() {
    if (!window.confirm('Завершить урок? Слова, предложения, правило и упражнения перейдут в раздел «Темы».')) return;
    const result = completeLesson(lesson!, useWordsStore.getState().items, topics, new Date(), usePhrasesStore.getState().items);
    if (result.topic) useTopicsStore.getState().add(result.topic);
    result.newWords.forEach((w) => useWordsStore.getState().add(w));
    result.phrases.forEach((p) => usePhrasesStore.getState().add(p));
    if (result.grammar) useGrammarStore.getState().add(result.grammar);
    save(result.lesson);
  }

  function remove() {
    const plan = lessonDeletion(lesson!);
    const topicTitle = plan.topicId && topics.find((t) => t.id === plan.topicId)?.title;
    const parts = [
      topicTitle && `тема «${topicTitle}»`,
      plan.wordIds.length > 0 && `${plan.wordIds.length} ${pluralRu(plan.wordIds.length, ['слово', 'слова', 'слов'])}`,
      plan.phraseIds.length > 0 && `${plan.phraseIds.length} ${pluralRu(plan.phraseIds.length, ['фраза', 'фразы', 'фраз'])}`,
      plan.grammarId && 'правило и упражнения урока',
    ].filter(Boolean);
    const extra = parts.length ? ` Вместе с ним удалятся: ${parts.join(', ')}.` : '';
    if (!window.confirm(`Удалить урок «${lesson!.title}»?${extra} Это удалится на всех устройствах.`)) return;

    const words = useWordsStore.getState();
    const phrases = usePhrasesStore.getState();
    plan.wordIds.forEach((wid) => words.items.some((w) => w.id === wid) && words.remove(wid));
    plan.phraseIds.forEach((pid) => phrases.items.some((p) => p.id === pid) && phrases.remove(pid));
    if (plan.grammarId && useGrammarStore.getState().items.some((g) => g.id === plan.grammarId)) useGrammarStore.getState().remove(plan.grammarId);
    if (plan.topicId) {
      // Words the learner moved into this topic by hand were not created by the lesson: keep them in «Мои слова».
      const mine = LANGS[lesson!.lang ?? 'en'].myWordsTopic;
      useWordsStore.getState().items.filter((w) => w.category === plan.topicId).forEach((w) => useWordsStore.getState().update({ ...w, category: mine, edited: true }));
      usePhrasesStore.getState().items.filter((p) => p.category === plan.topicId).forEach((p) => usePhrasesStore.getState().update({ ...p, category: mine, edited: true }));
      if (useTopicsStore.getState().items.some((d) => d.id === plan.topicId)) useTopicsStore.getState().remove(plan.topicId);
    }
    useLessonsStore.getState().remove(lesson!.id);
    router.push('/lessons');
  }

  function saveEdits(input: LessonInput) {
    const next = commitLessonStudy(applyLessonEdits(lesson!, input), topics); // throws on an empty title: the form shows it
    try {
      updateLesson(next);
    } catch (err) {
      throw isQuotaError(err) ? new Error(QUOTA_MESSAGE) : err;
    }
    setError(null);
    setEditing(false);
  }

  function saveAnswer(pageId: string, answer: string) {
    const pages = lessonPages(lesson!).map((p) => (p.id === pageId ? { ...p, answer } : p));
    save({ ...lesson!, pages, images: undefined });
  }

  const done = lesson.status === 'completed';
  const pages = lessonPages(lesson);
  const deck = lesson.games.includes('cards') ? lessonDeck(lesson) : null;
  const diceMode = lesson.games.includes('dice') ? lessonDiceMode(lesson) : null;
  const practiceModes = lesson.games.filter((g) => g !== 'cards' && g !== 'dice');

  if (editing) {
    return (
      <div className="mx-auto max-w-3xl">
        <BackLink href="/lessons" label="Ко всем урокам" />
        {done && <p className="mb-3 text-sm text-amber-700 dark:text-amber-300">Урок уже завершён: изменения сохранятся в уроке, но слова и правило в теме останутся прежними.</p>}
        <LessonForm initial={lessonToInput(lesson)} onSave={saveEdits} onCancel={() => setEditing(false)} knownEnglish={studiedEnglish()} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/lessons" label="Ко всем урокам" />
      <div className="flex items-start gap-2">
        <h1 className="flex-1 text-xl font-bold">🎓 Урок {lesson.number} · {lesson.title}</h1>
        <button type="button" className="flex shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-sm hover:bg-violet-50 dark:hover:bg-violet-500/15" onClick={() => setEditing(true)}>
          <Pencil size={14} /> Изменить
        </button>
      </div>
      <p className="mb-4 text-xs text-gray-500">{lesson.date} · {done ? '✅ проведён' : 'запланирован'}</p>
      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      {lesson.topicId && (
        <Link href={`/topics/${lesson.topicId}`} className="card mb-6 block p-3 text-sm hover:border-pink-400">
          {done ? 'Материал урока теперь в разделе «Темы»' : 'Слова и предложения урока уже в изучении'} — <strong>открыть тему →</strong>
        </Link>
      )}

      {lesson.description && <p className="mb-6 whitespace-pre-line">{lesson.description}</p>}

      {pages.length > 0 && (
        <Section title="📖 Страницы учебника">
          <LessonBook pages={pages} onAnswer={saveAnswer} />
        </Section>
      )}
      {pages.length === 0 && !done && (
        <button type="button" className="card mb-6 block w-full border-dashed p-3 text-sm text-gray-500 hover:border-pink-400" onClick={() => setEditing(true)}>
          📖 Добавить страницы учебника с заданиями
        </button>
      )}

      {lesson.conditions && (
        <Section title="📋 Условия">
          <RichText text={lesson.conditions} className="card p-3" />
        </Section>
      )}

      {lesson.rules && (
        <Section title="📖 Правило">
          <RichText text={lesson.rules} className="card p-3" />
        </Section>
      )}

      {lesson.words.length > 0 && (
        <Section title={`📚 Слова (${lesson.words.length})`}>
          <VocabCardList items={practiceItems.slice(0, lesson.words.length)} />
        </Section>
      )}

      {lesson.practice.exercises.length > 0 && (
        <Section title="✏️ Упражнения">
          <HomeworkExercises homework={lesson.practice} onUpdate={(practice: Homework) => save({ ...lesson, practice })} />
        </Section>
      )}

      {practiceModes.length > 0 && practiceItems.length > 0 && (
        <Section title="🎮 Игры урока">
          <TopicPractice items={practiceItems} onUpdateItem={() => {}} modes={practiceModes} />
        </Section>
      )}

      {deck && (
        <Section title="🃏 Карты-вопросы">
          <QuestionCards key={deck.questions.join('\n')} decks={[deck]} only />
        </Section>
      )}

      {diceMode && (
        <Section title="🎲 Кубики">
          <DiceGame key={JSON.stringify(lesson.dice)} items={practiceItems} modes={[diceMode]} only />
        </Section>
      )}

      {!done && (
        <button
          type="button"
          className="mt-4 w-full rounded-full bg-gradient-to-r from-violet-600 to-pink-500 py-3 text-lg font-extrabold text-white shadow-lg shadow-pink-500/30"
          onClick={finish}
        >
          ✅ Завершить урок
        </button>
      )}

      <button type="button" className="mt-8 flex items-center gap-1 text-sm text-gray-500 hover:text-red-600" onClick={remove}>
        <Trash2 size={14} /> Удалить урок
      </button>
    </div>
  );
}
