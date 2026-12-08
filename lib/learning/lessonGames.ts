import { Lesson, LessonDice } from '@/types/models';
import { QuestionDeck, parseQuestions } from './questionCards';
import { DICE_MODES, DIE_FACES, DiceMode, Die } from './diceGame';

type LessonRef = Pick<Lesson, 'id' | 'number' | 'title' | 'questions' | 'dice'> & Partial<Pick<Lesson, 'pages'>>;

/** Questions from the tasks under the textbook pages: every line ending with «?». */
export function taskQuestions(lesson: Partial<Pick<Lesson, 'pages'>>): string[] {
  return (lesson.pages ?? []).flatMap((p) => parseQuestions(p.task ?? '').filter((line) => line.endsWith('?')));
}

/** The lesson's questions as a deck for «Карты-вопросы»: the teacher's list, then questions from the page tasks. */
export function lessonDeck(lesson: LessonRef): QuestionDeck | null {
  const questions = [...new Set([...(lesson.questions ?? []), ...taskQuestions(lesson)])];
  if (!questions.length) return null;
  return { id: `lesson-${lesson.id}`, title: `Урок ${lesson.number} · ${lesson.title}`, emoji: '🎓', questions };
}

function customDice(dice: LessonDice): [Die, Die] {
  return [0, 1].map((d) => ({
    name: dice.names?.[d]?.trim() || `Кубик ${d + 1}`,
    faces: Array.from({ length: DIE_FACES }, (_, f) => ({ label: dice.faces?.[d]?.[f]?.trim() ?? '' })),
  })) as [Die, Die];
}

/** Whether the teacher's own dice have something on both of them. */
export function isDiceFilled(dice: LessonDice): boolean {
  return dice.mode !== 'custom' || [0, 1].every((d) => dice.faces?.[d]?.some((f) => f?.trim()));
}

/** The lesson's dice as a mode for «Кубики»: a ready mode, or the teacher's own dice. */
export function lessonDiceMode(lesson: LessonRef): DiceMode | null {
  const dice = lesson.dice;
  if (!dice || !isDiceFilled(dice)) return null;
  const id = `lesson-${lesson.id}`;
  if (dice.mode === 'custom') {
    return { id, title: `Урок ${lesson.number}`, emoji: '🎓', rules: `Кубики урока «${lesson.title}».`, dice: customDice(dice) };
  }
  const preset = DICE_MODES.find((m) => m.id === dice.mode);
  return preset ? { ...preset, id, title: `Урок ${lesson.number}: ${preset.title}`, emoji: '🎓' } : null;
}

/** For the «Игры» page: decks from every lesson, newest first. */
export function lessonDecks(lessons: LessonRef[]): QuestionDeck[] {
  return [...lessons].sort((a, b) => b.number - a.number).flatMap((l) => lessonDeck(l) ?? []);
}

/** For the «Игры» page: the teachers' own dice from lessons (ready modes are there already). */
export function lessonDiceModes(lessons: LessonRef[]): DiceMode[] {
  return [...lessons]
    .sort((a, b) => b.number - a.number)
    .filter((l) => l.dice?.mode === 'custom')
    .flatMap((l) => lessonDiceMode(l) ?? []);
}
