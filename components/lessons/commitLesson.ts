import { Lesson, Topic } from '@/types/models';
import { prepareLessonStudy } from '@/lib/learning/lessons';
import { useWordsStore } from '@/lib/storage/wordsStore';
import { usePhrasesStore } from '@/lib/storage/phrasesStore';
import { useTopicsStore } from '@/lib/storage/topicsStore';

/** Puts the lesson's new words and sentences into study (its topic, flashcards, games) and returns the lesson to store. */
export function commitLessonStudy(lesson: Lesson, topics: Topic[]): Lesson {
  const study = prepareLessonStudy(lesson, useWordsStore.getState().items, usePhrasesStore.getState().items, topics);
  if (study.topic) useTopicsStore.getState().add(study.topic);
  study.newWords.forEach((w) => useWordsStore.getState().add(w));
  study.newPhrases.forEach((p) => usePhrasesStore.getState().add(p));
  return study.lesson;
}

/** English of every word and phrase already studied (for the lesson form not to offer them again). */
export function studiedEnglish(): string[] {
  return [...useWordsStore.getState().items, ...usePhrasesStore.getState().items].map((i) => i.english);
}
