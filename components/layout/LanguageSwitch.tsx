'use client';

import { LANGS, Lang, useLanguageStore } from '@/lib/learning/language';
import { cn } from '@/lib/utils';

/** 🇬🇧 English / 🇹🇷 Türkçe: what to study. Each device remembers its own choice. */
export function LanguageSwitch({ className }: { className?: string }) {
  const lang = useLanguageStore((s) => s.lang);
  const setLang = useLanguageStore((s) => s.setLang);
  return (
    <div role="group" aria-label="Язык" className={cn('inline-flex rounded-full border bg-white/70 p-0.5 dark:bg-white/5', className)}>
      {(Object.keys(LANGS) as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          className={cn(
            'rounded-full px-3 py-1 text-sm transition',
            lang === l ? 'bg-gradient-to-r from-violet-600 to-pink-500 font-semibold text-white shadow-md shadow-pink-500/20' : 'opacity-70 hover:opacity-100',
          )}
          onClick={() => setLang(l)}
        >
          {LANGS[l].flag} {LANGS[l].name}
        </button>
      ))}
    </div>
  );
}
