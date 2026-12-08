'use client';

import { useMemo } from 'react';
import { useWordsStore } from '@/lib/storage/wordsStore';
import { usePhrasesStore } from '@/lib/storage/phrasesStore';
import { useGrammarStore } from '@/lib/storage/grammarStore';
import { TOPICS } from '@/lib/seed/topics';
import { useTopicsStore } from '@/lib/storage/topicsStore';
import { effectiveTopics } from '@/lib/learning/topicEdits';
import { buildTopicContents, TopicContent } from '@/lib/learning/topics';
import { Topic, VocabItem } from '@/types/models';
import { useLanguageStore } from '@/lib/learning/language';

/** Every topic of every language: built-in ones with the user's renames / deletions, plus topics the user created. */
export function useAllTopics(): Topic[] {
  const docs = useTopicsStore((s) => s.items);
  return useMemo(() => effectiveTopics(TOPICS, docs), [docs]);
}

/** Topics of the language being studied now. */
export function useTopics(): Topic[] {
  const all = useAllTopics();
  const lang = useLanguageStore((s) => s.lang);
  return useMemo(() => all.filter((t) => (t.lang ?? 'en') === lang), [all, lang]);
}

/** Only the items of the language being studied (by their topic). */
export function useLangFilter(): <T extends { category: string }>(items: T[]) => T[] {
  const all = useAllTopics();
  const lang = useLanguageStore((s) => s.lang);
  return useMemo(() => {
    const langOf = new Map(all.map((t) => [t.id, t.lang ?? 'en']));
    return <T extends { category: string }>(items: T[]) => items.filter((i) => (langOf.get(i.category) ?? 'en') === lang);
  }, [all, lang]);
}

/** Words and phrases of the language being studied. */
export function useLangVocab(): { words: VocabItem[]; phrases: VocabItem[] } {
  const words = useWordsStore((s) => s.items);
  const phrases = usePhrasesStore((s) => s.items);
  const filter = useLangFilter();
  return useMemo(() => ({ words: filter(words), phrases: filter(phrases) }), [words, phrases, filter]);
}

export function useTopicContents(): TopicContent[] {
  const topics = useTopics();
  const docs = useTopicsStore((s) => s.items);
  const { words, phrases } = useLangVocab();
  const grammar = useGrammarStore((s) => s.items);
  const lang = useLanguageStore((s) => s.lang);
  const all = useAllTopics();
  return useMemo(() => {
    const custom = new Set(docs.filter((d) => d.custom && !d.hidden && (d.lang ?? 'en') === lang).map((d) => d.id));
    // A rule follows its topic's language; without a known topic it is English (it lands in «Другое» there).
    const langOf = new Map(all.map((t) => [t.id, t.lang ?? 'en']));
    const langGrammar = grammar.filter((g) => (langOf.get(g.topicId ?? '') ?? 'en') === lang);
    return buildTopicContents(topics, words, phrases, langGrammar, custom);
  }, [topics, docs, words, phrases, grammar, lang, all]);
}
/** Removes a word or phrase from whichever store holds it. */
export function useRemoveVocabItem(): (id: string) => void {
  const words = useWordsStore((s) => s.items);
  const removeWord = useWordsStore((s) => s.remove);
  const removePhrase = usePhrasesStore((s) => s.remove);
  return (id) => {
    if (words.some((w) => w.id === id)) removeWord(id);
    else removePhrase(id);
  };
}

/** Saves a reviewed item to whichever store (words or phrases) holds it. */
export function useUpdateVocabItem(): (item: VocabItem) => void {
  const words = useWordsStore((s) => s.items);
  const updateWord = useWordsStore((s) => s.update);
  const updatePhrase = usePhrasesStore((s) => s.update);
  return (item) => {
    if (words.some((w) => w.id === item.id)) updateWord(item);
    else updatePhrase(item);
  };
}
