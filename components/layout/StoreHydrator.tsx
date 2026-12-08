// components/layout/StoreHydrator.tsx
'use client';

import { useEffect } from 'react';
import { useWordsStore } from '@/lib/storage/wordsStore';
import { usePhrasesStore } from '@/lib/storage/phrasesStore';
import { useGrammarStore } from '@/lib/storage/grammarStore';
import { useExercisesStore } from '@/lib/storage/exercisesStore';
import { useHomeworkStore } from '@/lib/storage/homeworkStore';
import { useTopicsStore } from '@/lib/storage/topicsStore';
import { useLessonsStore } from '@/lib/storage/lessonsStore';
import { useSettingsStore } from '@/lib/storage/settingsStore';
import { mergeSeed } from '@/lib/seed/mergeSeed';
import { createSyncEngine } from '@/lib/sync/syncEngine';
import { supabaseRemote } from '@/lib/sync/remote';
import { useLanguageStore } from '@/lib/learning/language';
import { profileRemote, useProfileStore } from '@/lib/profile';

export function StoreHydrator() {
  useEffect(() => {
    useWordsStore.getState().hydrate();
    usePhrasesStore.getState().hydrate();
    useGrammarStore.getState().hydrate();
    useExercisesStore.getState().hydrate();
    useHomeworkStore.getState().hydrate();
    useTopicsStore.getState().hydrate();
    useLessonsStore.getState().hydrate();
    useSettingsStore.getState().hydrate();
    useProfileStore.getState().hydrate();
    useLanguageStore.getState().hydrate();

    // Tests and local design previews never talk to Supabase.
    if (process.env.NODE_ENV === 'test' || process.env.NEXT_PUBLIC_DISABLE_SYNC === '1') {
      mergeSeed();
      return;
    }

    const engine = createSyncEngine({ remote: profileRemote(supabaseRemote) });
    let active = true;
    void engine.start().then(({ pulled }) => {
      if (!active) return;
      // Seed only on top of the server's data: seeding a stale cache and pushing it could overwrite real progress.
      if (pulled) mergeSeed();
    });
    return () => {
      active = false;
      engine.stop();
    };
  }, []);

  const theme = useSettingsStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
    root.classList.toggle('dark', isDark);
  }, [theme]);

  return null;
}
