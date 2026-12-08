import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { embedUrl, LessonBook } from './LessonBook';
import { LessonForm } from './LessonForm';
import { applyLessonEdits, buildLesson, formatLessonWords, lessonPages, lessonToInput, parseLessonWords } from '@/lib/learning/lessons';

const lesson = () =>
  buildLesson(
    {
      title: 'Holidays',
      date: '2026-12-08',
      pages: [
        { id: 'p1', image: 'https://img/1.jpg', task: 'Read the text.\n## Answer\n1. Where was Anna?', links: ['wordwall.net/play/1', ' '] },
        { id: 'p2', task: 'Write 5 sentences.' },
        { id: 'empty' },
      ],
      words: 'lazy = ленивый | I was lazy yesterday. = Вчера я ленилась.\nsea = море',
      games: ['flashcards'],
    },
    1,
  );

describe('lesson words with examples', () => {
  it('reads and writes back «слово = перевод | пример = перевод»', () => {
    const { words } = parseLessonWords('lazy = ленивый | I was lazy yesterday. = Вчера я ленилась.\nsea = море\nnope');
    expect(words).toEqual([
      { english: 'lazy', translation: 'ленивый', example: 'I was lazy yesterday.', exampleTranslation: 'Вчера я ленилась.' },
      { english: 'sea', translation: 'море' },
    ]);
    expect(parseLessonWords(formatLessonWords(words)).words).toEqual(words);
  });
});

describe('lesson pages', () => {
  it('keeps pages with a picture, task or link and drops empty ones', () => {
    const l = lesson();
    expect(l.pages).toHaveLength(2);
    expect(l.pages![0].links).toEqual(['wordwall.net/play/1']);
  });

  it('plays YouTube links in its player', () => {
    expect(embedUrl('https://www.youtube.com/watch?v=abc123&t=5')).toBe('https://www.youtube.com/embed/abc123');
    expect(embedUrl('youtu.be/xyz')).toBe('https://www.youtube.com/embed/xyz');
    expect(embedUrl('https://en.islcollective.com/video/1')).toBe('https://en.islcollective.com/video/1');
  });

  it('shows older lessons’ pictures as pages', () => {
    expect(lessonPages({ id: 'x', images: ['a', 'b'] })).toEqual([{ id: 'x-img0', image: 'a' }, { id: 'x-img1', image: 'b' }]);
  });

  it('edits a lesson but keeps its exercises and status', () => {
    const l = { ...lesson(), status: 'completed' as const };
    const input = lessonToInput(l);
    expect(input.words).toContain('| I was lazy yesterday. = Вчера я ленилась.');
    const edited = applyLessonEdits(l, { ...input, title: 'Holidays 2', pages: input.pages!.slice(1) });
    expect(edited).toMatchObject({ title: 'Holidays 2', status: 'completed', practice: { title: 'Holidays 2' } });
    expect(edited.pages).toHaveLength(1);
    expect(() => applyLessonEdits(l, { ...input, title: '' })).toThrow();
  });

  it('shows one page at a time with its task, links and an answer box', () => {
    const onAnswer = vi.fn();
    render(<LessonBook pages={lesson().pages!} onAnswer={onAnswer} />);
    expect(screen.getByAltText('Страница учебника 1')).toHaveAttribute('src', 'https://img/1.jpg');
    expect(screen.getByText('Answer')).toBeInTheDocument();
    // A link opens inside the lesson («окно в окне»), with a way out to a separate tab.
    fireEvent.click(screen.getByRole('button', { name: /wordwall.net/ }));
    expect(screen.getByTitle('Ссылка: wordwall.net')).toHaveAttribute('src', 'https://wordwall.net/play/1');
    expect(screen.getByRole('link', { name: /Открыть отдельно/ })).toHaveAttribute('href', 'https://wordwall.net/play/1');
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть окно ссылки' }));
    expect(screen.queryByTitle('Ссылка: wordwall.net')).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('✍️ Мой ответ'), { target: { value: 'Anna was in Rome.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить ответ' }));
    expect(onAnswer).toHaveBeenCalledWith('p1', 'Anna was in Rome.');
    fireEvent.click(screen.getAllByRole('button', { name: 'Следующая страница' })[0]);
    expect(screen.getByText('Write 5 sentences.')).toBeInTheDocument();
    expect(screen.getByText('Страница 2 из 2')).toBeInTheDocument();
  });

  it('opens the form filled in for editing', async () => {
    const onSave = vi.fn();
    render(<LessonForm initial={lessonToInput(lesson())} onSave={onSave} onCancel={vi.fn()} translate={async (t) => `RU ${t}`} />);
    expect(screen.getByText('✏️ Изменить урок')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Holidays')).toBeInTheDocument();
    fireEvent.change(screen.getByDisplayValue('Write 5 sentences.'), { target: { value: 'Write 3 sentences.' } });
    fireEvent.click(screen.getByRole('button', { name: '+ Страница без фото' }));
    expect(screen.getByText('Страница 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить изменения' })); // first: new material from the tasks is shown for a check
    await waitFor(() => expect(screen.getByLabelText('Перевод «Where was Anna?»')).toHaveValue('RU Where was Anna?'));
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить изменения' }));
    expect(onSave.mock.calls[0][0].pages[1].task).toBe('Write 3 sentences.');
    expect(onSave.mock.calls[0][0].sentences).toContain('Where was Anna? = RU Where was Anna?');
  });
});
