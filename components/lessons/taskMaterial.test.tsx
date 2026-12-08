import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LessonForm } from './LessonForm';
import { findTaskMaterial, newTaskWords, knownWordSet, taskSentences, translateEnRu } from '@/lib/learning/taskWords';
import { buildLesson, completeLesson, prepareLessonStudy } from '@/lib/learning/lessons';
import { createInitialReviewState } from '@/lib/learning/review';
import { Word } from '@/types/models';

const task = 'Read the text and answer the questions:\n1. Where was Anna last summer?\n2. Did she visit the museums?\n💡 Use was / were.';

describe('finding new material in tasks', () => {
  it('takes sentences, not instructions', () => {
    expect(taskSentences(task)).toEqual(['Where was Anna last summer?', 'Did she visit the museums?']);
  });

  it('takes new words: no grammar words, names or known words (any form)', () => {
    const words = newTaskWords(task, knownWordSet(['visit', 'summer']));
    expect(words).toContain('museums');
    expect(words).toContain('last');
    expect(words).not.toContain('anna');
    expect(words).not.toContain('visit');
    expect(words).not.toContain('was');
  });

  it('skips what is known or turned down', () => {
    const found = findTaskMaterial([task], [], ['museums', 'last', 'visit', 'summer', 'Where was Anna last summer?']);
    expect(found).toEqual([{ kind: 'sentence', english: 'Did she visit the museums?' }]);
  });

  it('translates through the online translator, null when it fails', async () => {
    const ok = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ responseData: { translatedText: 'музей' } }) });
    expect(await translateEnRu('museum', ok as unknown as typeof fetch)).toBe('музей');
    expect(ok.mock.calls[0][0]).toContain('langpair=en|ru');
    const down = vi.fn().mockRejectedValue(new Error('offline'));
    expect(await translateEnRu('museum', down as unknown as typeof fetch)).toBeNull();
  });
});

describe('lesson material goes into study on save', () => {
  const word = (english: string): Word => ({ id: english, english, translation: '-', category: 'x', tags: [], dateAdded: '2026-12-08', review: createInitialReviewState() });

  it('adds new words and sentences into the lesson topic, once', () => {
    const lesson = buildLesson({ title: 'Trip', date: '2026-12-08', words: 'museum = музей\nsea = море', sentences: 'Where was Anna? = Где была Анна?', games: [] }, 5);
    const study = prepareLessonStudy(lesson, [word('sea')], [], []);
    expect(study.topic?.title).toBe('Trip');
    expect(study.newWords.map((w) => w.english)).toEqual(['museum']);
    expect(study.newPhrases.map((p) => p.english)).toEqual(['Where was Anna?']);
    expect(study.newWords[0].category).toBe(study.lesson.topicId);
    expect(study.lesson.created?.wordIds).toEqual([study.newWords[0].id]);

    // saving again adds nothing, and completing reuses the same topic
    const topic = { ...study.topic!, id: study.lesson.topicId! };
    const again = prepareLessonStudy(study.lesson, [word('sea'), ...study.newWords], study.newPhrases, [topic]);
    expect(again.newWords).toEqual([]);
    const done = completeLesson(study.lesson, [word('sea'), ...study.newWords], [topic], new Date(), study.newPhrases);
    expect(done.topic).toBeNull();
    expect(done.newWords).toEqual([]);
    expect(done.phrases).toEqual([]);
    expect(done.lesson.created?.wordIds).toEqual(study.lesson.created?.wordIds);
  });
});

describe('the lesson form checks new task material first', () => {
  it('shows what it found with a translation, then saves what is ticked', async () => {
    const onSave = vi.fn();
    const translate = vi.fn(async (t: string) => ({ museums: 'Музеи', last: 'последний' } as Record<string, string>)[t] ?? `RU ${t}`);
    render(
      <LessonForm
        initial={{ title: 'Trip', date: '2026-12-08', words: '', games: [], pages: [{ id: 'p', task: '1. Did she visit the museums last summer?' }] }}
        knownEnglish={['visit', 'summer']}
        translate={translate}
        onSave={onSave}
        onCancel={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить изменения' }));
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByText('🔎 Новое из заданий')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText('Перевод «museums»')).toHaveValue('музеи'));
    fireEvent.click(screen.getByLabelText('Добавить «last»'));
    await waitFor(() => expect(screen.getByLabelText('Перевод «Did she visit the museums last summer?»')).not.toHaveValue(''));
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить изменения' }));
    const input = onSave.mock.calls[0][0];
    expect(input.words).toBe('museums = музеи');
    expect(input.sentences).toBe('Did she visit the museums last summer? = RU Did she visit the museums last summer?');
    expect(input.ignoredTaskWords).toEqual(['last']);
  });
});
