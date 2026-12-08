import { create } from 'zustand';
import { currentProfile, PROFILES, profileKey } from '@/lib/profile';

/** The language being learned. Each topic belongs to one; words, rules and lessons follow their topic. */
export type Lang = 'en' | 'tr';

export interface LangInfo {
  flag: string;
  name: string;
  speech: string; // speech synthesis / recognition
  translate: string; // code for the online translator
  appName: string;
  /** Letters of the alphabet, for «Буквы». */
  letters: string;
  /** «Мои слова» of this language: where «+ слово» puts new words. */
  myWordsTopic: string;
}

export const LANGS: Record<Lang, LangInfo> = {
  en: { flag: '🇬🇧', name: 'English', speech: 'en-US', translate: 'en', appName: 'MJay English', letters: 'abcdefghijklmnopqrstuvwxyz', myWordsTopic: 'my-words' },
  tr: { flag: '🇹🇷', name: 'Türkçe', speech: 'tr-TR', translate: 'tr', appName: 'MJay Türkçe', letters: 'abcçdefgğhıijklmnoöprsştuüvyz', myWordsTopic: 'tr-my-words' },
};

export const LANG_KEY = 'mjay-language';

interface LanguageState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  hydrate: () => void;
}

/** Kept on this device only (not synced), separately for each person. */
export const useLanguageStore = create<LanguageState>((set) => ({
  lang: 'en',
  setLang: (lang) => {
    if (typeof window !== 'undefined') window.localStorage.setItem(profileKey(LANG_KEY), lang);
    set({ lang });
  },
  hydrate: () => {
    if (typeof window === 'undefined') return;
    const saved = window.localStorage.getItem(profileKey(LANG_KEY));
    set({ lang: saved === 'en' || saved === 'tr' ? saved : PROFILES[currentProfile()].defaultLang });
  },
}));

export function currentLang(): Lang {
  return useLanguageStore.getState().lang;
}

export function useLang(): LangInfo & { lang: Lang } {
  const lang = useLanguageStore((s) => s.lang);
  return { lang, ...LANGS[lang] };
}

/** The language of a word / phrase / rule: the one of its topic (English when the topic is unknown). */
export function langOfTopic(topicId: string | undefined, topics: { id: string; lang?: Lang }[]): Lang {
  return topics.find((t) => t.id === topicId)?.lang ?? 'en';
}

/** Lower case that knows Turkish I / ı and İ / i. */
export function lowerFor(text: string, lang: Lang = currentLang()): string {
  return lang === 'tr' ? text.toLocaleLowerCase('tr-TR') : text.toLowerCase();
}
