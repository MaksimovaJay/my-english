import { Exercise, FillBlankItem, GameId, GrammarTopic, Lesson, LessonDice, LessonPage, Phrase, SentenceOrderItem, Topic, Word } from '@/types/models';
import { parseQuestions } from './questionCards';
import { isDiceFilled } from './lessonGames';
import { generateId } from '@/lib/utils';
import { parseWordLines } from './homeworkWords';
import { newTopicDoc, TopicDoc } from './topicEdits';
import { createInitialReviewState } from './review';
import { toISODate } from './date';

export const DEFAULT_LESSON_GAMES: GameId[] = ['flashcards', 'matching', 'floating'];

export interface LessonInput {
  title: string;
  date: string;
  description?: string;
  images?: string[]; // older form: loose pictures, turned into pages
  pages?: LessonPage[];
  words: string; // «слово = перевод | пример = перевод примера» per line
  conditions?: string;
  rules?: string;
  games: GameId[];
  questions?: string; // one per line
  dice?: LessonDice;
  lang?: Lesson['lang'];
  sentences?: string; // «sentence = перевод» per line
  ignoredTaskWords?: string[];
}

/** The lesson's card questions and dice, as stored (nothing stored when left empty). */
function lessonGameFields(input: LessonInput): Pick<Lesson, 'questions' | 'dice' | 'sentences' | 'ignoredTaskWords'> {
  const questions = parseQuestions(input.questions ?? '');
  const dice = input.dice && input.dice.mode !== 'none' && isDiceFilled(input.dice) ? input.dice : undefined;
  const sentences = parseWordLines(input.sentences ?? '').words;
  return {
    questions: questions.length ? questions : undefined,
    dice,
    sentences: sentences.length ? sentences : undefined,
    ignoredTaskWords: input.ignoredTaskWords?.length ? input.ignoredTaskWords : undefined,
  };
}

type LessonWord = Lesson['words'][number];

/**
 * Lesson words, one per line: «lazy = ленивый», optionally with an example after «|»:
 * «lazy = ленивый | I was lazy yesterday. = Вчера я ленилась.»
 */
export function parseLessonWords(text: string): { words: LessonWord[]; skipped: string[] } {
  const words: LessonWord[] = [];
  const skipped: string[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const [head, ...tail] = line.split('|');
    const parsed = parseWordLines(head).words[0];
    if (!parsed) {
      skipped.push(line);
      continue;
    }
    const exampleText = tail.join('|').trim();
    const [example, ...exampleRu] = exampleText.split('=');
    words.push({
      ...parsed,
      ...(example?.trim() && { example: example.trim() }),
      ...(exampleRu.join('=').trim() && { exampleTranslation: exampleRu.join('=').trim() }),
    });
  }
  return { words, skipped };
}

export function formatLessonWords(words: LessonWord[]): string {
  return words
    .map((w) => {
      const example = w.example ? ` | ${w.example}${w.exampleTranslation ? ` = ${w.exampleTranslation}` : ''}` : '';
      return `${w.english} = ${w.translation}${example}`;
    })
    .join('\n');
}

/** Pages worth keeping (with a picture, a task or a link); empty links dropped. */
export function cleanPages(pages: LessonPage[]): LessonPage[] {
  return pages
    .map((p) => ({
      id: p.id,
      ...(p.image && { image: p.image }),
      ...(p.task?.trim() && { task: p.task.trim() }),
      ...(p.links?.some((l) => l.trim()) && { links: p.links.map((l) => l.trim()).filter(Boolean) }),
      ...(p.answer?.trim() && { answer: p.answer }),
    }))
    .filter((p) => p.image || p.task || p.links);
}

export function newPage(image?: string): LessonPage {
  return { id: generateId(), ...(image && { image }) };
}

/** A lesson's pages; older lessons kept loose pictures, each of which becomes a page. */
export function lessonPages(lesson: Pick<Lesson, 'id' | 'pages' | 'images'>): LessonPage[] {
  if (lesson.pages) return lesson.pages;
  return (lesson.images ?? []).map((image, i) => ({ id: `${lesson.id}-img${i}`, image }));
}

function inputPages(input: LessonInput): LessonPage[] {
  return cleanPages([...(input.pages ?? []), ...(input.images ?? []).map((image) => newPage(image))]);
}

/** The form's starting values for editing a lesson. */
export function lessonToInput(lesson: Lesson): LessonInput {
  return {
    title: lesson.title,
    date: lesson.date,
    description: lesson.description ?? '',
    pages: lessonPages(lesson),
    words: formatLessonWords(lesson.words),
    conditions: lesson.conditions ?? '',
    rules: lesson.rules ?? '',
    games: lesson.games,
    questions: (lesson.questions ?? []).join('\n'),
    dice: lesson.dice,
    sentences: (lesson.sentences ?? []).map((s) => `${s.english} = ${s.translation}`).join('\n'),
    ignoredTaskWords: lesson.ignoredTaskWords,
  };
}

/** «Изменить урок»: new values from the form; exercises, progress and status stay as they were. */
export function applyLessonEdits(lesson: Lesson, input: LessonInput): Lesson {
  const title = input.title.trim();
  if (!title) throw new Error('Напишите название урока.');
  const pages = inputPages(input);
  return {
    ...lesson,
    title,
    date: input.date,
    description: optional(input.description),
    images: undefined,
    pages: pages.length ? pages : undefined,
    words: parseLessonWords(input.words).words,
    conditions: optional(input.conditions),
    rules: optional(input.rules),
    games: input.games,
    ...lessonGameFields(input),
    practice: { ...lesson.practice, title, assignedDate: input.date },
  };
}

export function nextLessonNumber(lessons: Pick<Lesson, 'number'>[]): number {
  return Math.max(0, ...lessons.map((l) => l.number)) + 1;
}

const optional = (text?: string) => text?.trim() || undefined;

export function buildLesson(input: LessonInput, number: number): Lesson {
  const title = input.title.trim();
  if (!title) throw new Error('Напишите название урока.');
  const id = generateId();
  return {
    id,
    ...(input.lang && input.lang !== 'en' && { lang: input.lang }),
    number,
    title,
    date: input.date,
    description: optional(input.description),
    pages: inputPages(input).length ? inputPages(input) : undefined,
    words: parseLessonWords(input.words).words,
    conditions: optional(input.conditions),
    rules: optional(input.rules),
    games: input.games,
    ...lessonGameFields(input),
    // Exercises are added later (from screenshots), into the same structure homework uses.
    practice: { id: `${id}-practice`, title, assignedDate: input.date, status: 'not-started', exercises: [], progress: {} },
    status: 'planned',
  };
}

export interface LessonCompletion {
  topic: (TopicDoc & Topic) | null; // null: the lesson already has its topic
  newWords: Word[];
  phrases: Phrase[];
  grammar: GrammarTopic | null;
  lesson: Lesson;
}

/** Exercises that can live in a topic's «Упражнения» tab (fill-blank / multiple choice; word bank becomes fill-blank). */
function topicExercises(exercises: Exercise[]): Exercise[] {
  return exercises.flatMap((ex): Exercise[] => {
    if (ex.type === 'fill-blank' || ex.type === 'multiple-choice') return [ex];
    if (ex.type === 'word-bank') return [{ id: ex.id, type: 'fill-blank', instruction: ex.instruction, items: ex.items as FillBlankItem[] }];
    return [];
  });
}

/** The lesson's own topic: the one it already has, or a new one. */
function lessonTopic(lesson: Lesson, topics: Topic[]): { topic: (TopicDoc & Topic) | null; topicId: string } {
  const existing = lesson.topicId ? topics.find((t) => t.id === lesson.topicId) : undefined;
  if (existing) return { topic: null, topicId: existing.id };
  const topic = newTopicDoc({ title: lesson.title, emoji: '🎓', group: 'class', lang: lesson.lang }, topics);
  return { topic, topicId: topic.id };
}

function freshItem(topicId: string, today: Date) {
  const dateAdded = toISODate(today);
  return (english: string, translation: string, example?: string, exampleTranslation?: string): Word => ({
    id: generateId(),
    english,
    translation,
    ...(example && { example }),
    ...(exampleTranslation && { exampleTranslation }),
    category: topicId,
    tags: [],
    dateAdded,
    review: createInitialReviewState(today),
  });
}

const sameText = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export interface LessonStudy {
  topic: (TopicDoc & Topic) | null; // a topic to add (first save of the lesson)
  newWords: Word[];
  newPhrases: Phrase[];
  lesson: Lesson;
}

/**
 * On every save: the lesson's words and sentences go straight into study (flashcards, games, «Повторение»),
 * in the lesson's own topic. Ones already in the base are not added twice.
 */
export function prepareLessonStudy(lesson: Lesson, existingWords: Word[], existingPhrases: Phrase[], topics: Topic[], today: Date = new Date()): LessonStudy {
  const newWords: Word[] = [];
  const newPhrases: Phrase[] = [];
  const pending = lesson.words.filter((w) => ![...existingWords].some((e) => sameText(e.english, w.english)));
  const pendingSentences = (lesson.sentences ?? []).filter((s) => !existingPhrases.some((e) => sameText(e.english, s.english)));
  if (pending.length === 0 && pendingSentences.length === 0) return { topic: null, newWords, newPhrases, lesson };

  const { topic, topicId } = lessonTopic(lesson, topics);
  const fresh = freshItem(topicId, today);
  for (const w of pending) {
    if (!newWords.some((n) => sameText(n.english, w.english))) newWords.push(fresh(w.english, w.translation, w.example, w.exampleTranslation));
  }
  for (const s of pendingSentences) {
    if (!newPhrases.some((n) => sameText(n.english, s.english))) newPhrases.push(fresh(s.english, s.translation));
  }
  const created = {
    ...lesson.created,
    wordIds: [...(lesson.created?.wordIds ?? []), ...newWords.map((w) => w.id)],
    phraseIds: [...(lesson.created?.phraseIds ?? []), ...newPhrases.map((p) => p.id)],
  };
  return { topic, newWords, newPhrases, lesson: { ...lesson, topicId, created } };
}

/** «Завершить урок»: the lesson's words, sentences, rule and exercises go into its topic (made now if it has none yet). */
export function completeLesson(lesson: Lesson, existingWords: Word[], topics: Topic[], today: Date = new Date(), existingPhrases: Phrase[] = []): LessonCompletion {
  const { topic, topicId } = lessonTopic(lesson, topics);
  const dateAdded = toISODate(today);
  const fresh = freshItem(topicId, today);

  const newWords: Word[] = [];
  for (const w of lesson.words) {
    const known = [...existingWords, ...newWords].some((e) => sameText(e.english, w.english));
    if (!known) newWords.push(fresh(w.english, w.translation, w.example, w.exampleTranslation));
  }

  const phrases: Phrase[] = [];
  const sentences = [
    ...(lesson.sentences ?? []),
    ...lesson.practice.exercises
      .filter((ex) => ex.type === 'sentence-order')
      .flatMap((ex) => (ex.items as SentenceOrderItem[]).map((s) => ({ english: s.sentence, translation: s.translation ?? '—' }))),
  ];
  for (const s of sentences) {
    const known = [...existingPhrases, ...phrases].some((e) => sameText(e.english, s.english));
    if (!known) phrases.push(fresh(s.english, s.translation));
  }

  const exercises = topicExercises(lesson.practice.exercises);
  const explanation = [lesson.rules, lesson.conditions && `Условия урока:\n${lesson.conditions}`].filter(Boolean).join('\n\n');
  const grammar: GrammarTopic | null =
    explanation || exercises.length
      ? { id: `lesson-${lesson.id}`, topicId, title: `Правило: ${lesson.title}`, explanation, examples: [], practiceExercises: exercises, dateAdded }
      : null;

  const created = {
    wordIds: [...(lesson.created?.wordIds ?? []), ...newWords.map((w) => w.id)],
    phraseIds: [...(lesson.created?.phraseIds ?? []), ...phrases.map((p) => p.id)],
    grammarId: grammar?.id,
  };
  return { topic, newWords, phrases, grammar, lesson: { ...lesson, status: 'completed', topicId, created } };
}
/** What deleting a lesson removes: the lesson and everything its completion created (words that existed before stay). */
export function lessonDeletion(lesson: Lesson): { topicId?: string; wordIds: string[]; phraseIds: string[]; grammarId?: string } {
  return {
    topicId: lesson.topicId,
    wordIds: lesson.created?.wordIds ?? [],
    phraseIds: lesson.created?.phraseIds ?? [],
    grammarId: lesson.created?.grammarId,
  };
}
