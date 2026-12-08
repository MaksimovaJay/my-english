'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { LessonPage } from '@/types/models';
import { RichText } from '@/components/shared/RichText';
import { cn } from '@/lib/utils';

function linkLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function href(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function AnswerBox({ page, onSave }: { page: LessonPage; onSave: (answer: string) => void }) {
  const [text, setText] = useState(page.answer ?? '');
  const saved = text === (page.answer ?? '');
  return (
    <div className="mt-3">
      <label htmlFor={`answer-${page.id}`} className="mb-1 block text-sm font-semibold">✍️ Мой ответ</label>
      <textarea
        id={`answer-${page.id}`}
        className="min-h-24 w-full rounded-lg border bg-transparent p-2 text-sm"
        placeholder="Пишите ответ здесь — он сохранится в уроке"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => !saved && onSave(text)}
      />
      <div className="flex items-center gap-2 text-xs">
        <button type="button" className="rounded-full border px-3 py-1 disabled:opacity-40" disabled={saved} onClick={() => onSave(text)}>
          Сохранить ответ
        </button>
        {saved && text && <span className="text-green-600">Сохранено ✓</span>}
      </div>
    </div>
  );
}

/** The lesson's textbook pages, one at a time: the photo, the task under it, links and the learner's answer. */
export function LessonBook({ pages, onAnswer }: { pages: LessonPage[]; onAnswer?: (pageId: string, answer: string) => void }) {
  const [index, setIndex] = useState(0);
  if (pages.length === 0) return null;
  const i = Math.min(index, pages.length - 1);
  const page = pages[i];

  const nav = (
    <div className="flex items-center justify-center gap-1">
      <button type="button" aria-label="Предыдущая страница" className="rounded-full border p-1.5 disabled:opacity-30" disabled={i === 0} onClick={() => setIndex(i - 1)}>
        <ChevronLeft size={18} />
      </button>
      <div className="flex flex-wrap justify-center gap-1">
        {pages.map((p, n) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Страница ${n + 1}`}
            aria-current={n === i ? 'page' : undefined}
            className={cn('h-8 min-w-8 rounded-full border px-2 text-sm', n === i && 'border-transparent bg-gradient-to-r from-violet-600 to-pink-500 text-white')}
            onClick={() => setIndex(n)}
          >
            {n + 1}
          </button>
        ))}
      </div>
      <button type="button" aria-label="Следующая страница" className="rounded-full border p-1.5 disabled:opacity-30" disabled={i === pages.length - 1} onClick={() => setIndex(i + 1)}>
        <ChevronRight size={18} />
      </button>
    </div>
  );

  return (
    <div>
      {pages.length > 1 && <div className="mb-3">{nav}</div>}
      <article className="card overflow-hidden">
        <div className="flex items-center justify-between border-b px-4 py-2 text-xs text-gray-500">
          <span>Страница {i + 1} из {pages.length}</span>
          {page.image && (
            <a href={page.image} target="_blank" rel="noreferrer" className="text-violet-600 underline dark:text-pink-300">
              открыть крупно
            </a>
          )}
        </div>
        {page.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={page.image} alt={`Страница учебника ${i + 1}`} className="mx-auto block max-h-[65vh] w-full bg-white object-contain" />
        )}
        <div className="p-4">
          {page.task && (
            <div>
              <h3 className="mb-1 text-sm font-semibold">✏️ Задание</h3>
              <RichText text={page.task} />
            </div>
          )}
          {page.links && page.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {page.links.map((url) => (
                <a
                  key={url}
                  href={href(url)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 rounded-full border px-3 py-1 text-sm text-violet-700 hover:bg-violet-50 dark:text-pink-200 dark:hover:bg-violet-500/15"
                >
                  <ExternalLink size={14} /> {linkLabel(href(url))}
                </a>
              ))}
            </div>
          )}
          {onAnswer && (page.task || page.image) && <AnswerBox key={page.id} page={page} onSave={(answer) => onAnswer(page.id, answer)} />}
        </div>
      </article>
      {pages.length > 1 && <div className="mt-3">{nav}</div>}
    </div>
  );
}
