'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Trash2 } from 'lucide-react';
import { LessonPage } from '@/types/models';
import { compressImage } from '@/lib/learning/images';
import { uploadImage } from '@/lib/sync/images';
import { newPage } from '@/lib/learning/lessons';

interface LessonPagesEditorProps {
  pages: LessonPage[];
  onChange: (pages: LessonPage[]) => void;
  compress?: (file: Blob) => Promise<string>;
  upload?: (dataUrl: string) => Promise<string>;
}

const field = 'w-full rounded border bg-transparent px-2 py-1.5 font-normal';
const small = 'rounded-full border px-3 py-1 text-xs hover:bg-violet-50 disabled:opacity-30 dark:hover:bg-violet-500/15';

/**
 * «Страницы учебника»: each page is a photo of the book with the teacher's task under it (and links).
 * Several photos at once → one page each; Ctrl+V pastes a screenshot as a new page.
 */
export function LessonPagesEditor({ pages, onChange, compress = compressImage, upload = uploadImage }: LessonPagesEditorProps) {
  const addRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const [replacing, setReplacing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Uploads finish later: always build on the latest pages.
  const latest = useRef({ pages, onChange });
  latest.current = { pages, onChange };

  async function toImages(files: Blob[]): Promise<string[]> {
    const pictures = files.filter((f) => f.type.startsWith('image/'));
    if (pictures.length === 0) return [];
    setBusy(true);
    try {
      const images = await Promise.all(pictures.map(async (f) => upload(await compress(f))));
      setError(null);
      return images;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось добавить картинку.');
      return [];
    } finally {
      setBusy(false);
    }
  }

  async function addPages(files: Blob[]) {
    const images = await toImages(files);
    if (images.length) latest.current.onChange([...latest.current.pages, ...images.map((image) => newPage(image))]);
  }

  async function replaceImage(id: string, files: Blob[]) {
    const [image] = await toImages(files);
    if (image) latest.current.onChange(latest.current.pages.map((p) => (p.id === id ? { ...p, image } : p)));
  }

  useEffect(() => {
    function onPaste(e: ClipboardEvent) {
      const files = Array.from(e.clipboardData?.files ?? []);
      if (files.some((f) => f.type.startsWith('image/'))) {
        e.preventDefault();
        void addPages(files);
      }
    }
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function patch(id: string, changes: Partial<LessonPage>) {
    onChange(pages.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  }

  function move(i: number, by: number) {
    const next = [...pages];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    onChange(next);
  }

  return (
    <div className="flex flex-col gap-3">
      {pages.map((page, i) => (
        <div key={page.id} className="rounded-xl border p-3">
          <div className="mb-2 flex items-center gap-2">
            <span className="font-semibold">Страница {i + 1}</span>
            <span className="ml-auto flex gap-1">
              <button type="button" className={small} aria-label={`Страницу ${i + 1} выше`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={14} /></button>
              <button type="button" className={small} aria-label={`Страницу ${i + 1} ниже`} disabled={i === pages.length - 1} onClick={() => move(i, 1)}><ArrowDown size={14} /></button>
              <button
                type="button"
                className={`${small} text-red-600`}
                aria-label={`Удалить страницу ${i + 1}`}
                onClick={() => (page.image || page.task ? window.confirm(`Удалить страницу ${i + 1}?`) : true) && onChange(pages.filter((p) => p.id !== page.id))}
              >
                <Trash2 size={14} />
              </button>
            </span>
          </div>

          {page.image ? (
            <div className="mb-2 flex items-start gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.image} alt={`Страница ${i + 1}`} className="max-h-48 rounded border bg-white object-contain" />
              <div className="flex flex-col gap-1">
                <button type="button" className={small} onClick={() => { setReplacing(page.id); replaceRef.current?.click(); }}>Заменить фото</button>
                <button type="button" className={small} onClick={() => patch(page.id, { image: undefined })}>Убрать фото</button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="mb-2 flex h-20 w-full items-center justify-center gap-2 rounded border border-dashed text-xs text-gray-500"
              onClick={() => { setReplacing(page.id); replaceRef.current?.click(); }}
            >
              <ImagePlus size={18} /> Добавить фото страницы
            </button>
          )}

          <label className="flex flex-col gap-1 text-sm font-medium">
            ✏️ Задание к этой странице
            <textarea
              className={`${field} min-h-20`}
              placeholder={'например: Read the text. Answer the questions:\n1. Where was Anna last summer?\n2. …'}
              value={page.task ?? ''}
              onChange={(e) => patch(page.id, { task: e.target.value })}
            />
          </label>
          <label className="mt-2 flex flex-col gap-1 text-sm font-medium">
            🔗 Ссылки
            <span className="text-xs font-normal text-gray-500">По одной на строку: Wordwall, YouTube, Google Docs, аудио…</span>
            <textarea
              className={`${field} min-h-10`}
              autoCapitalize="none"
              placeholder="https://wordwall.net/…"
              value={(page.links ?? []).join('\n')}
              onChange={(e) => patch(page.id, { links: e.target.value.split('\n') })}
            />
          </label>
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm" onClick={() => addRef.current?.click()}>
          <ImagePlus size={16} /> Добавить страницы из фото
        </button>
        <button type="button" className="rounded-full border px-3 py-1.5 text-sm" onClick={() => onChange([...pages, newPage()])}>
          + Страница без фото
        </button>
      </div>
      <p className="text-xs text-gray-500">
        {busy ? 'Загружаю…' : 'Можно выбрать сразу несколько фото — каждое станет отдельной страницей. Скриншот можно вставить через Ctrl+V.'}
      </p>
      {error && <p className="text-xs text-red-600">{error}</p>}

      <input
        ref={addRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        aria-label="Фото страниц"
        onChange={(e) => {
          void addPages(Array.from(e.target.files ?? []));
          e.target.value = '';
        }}
      />
      <input
        ref={replaceRef}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label="Фото для страницы"
        onChange={(e) => {
          if (replacing) void replaceImage(replacing, Array.from(e.target.files ?? []));
          e.target.value = '';
        }}
      />
    </div>
  );
}
