'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { TopicCard } from '@/components/topics/TopicCard';
import { useTopicContents, useTopics } from '@/components/topics/useTopicContents';
import { TopicDialog } from '@/components/topics/TopicDialog';
import { newTopicDoc } from '@/lib/learning/topicEdits';
import { useTopicsStore } from '@/lib/storage/topicsStore';
import { useLang } from '@/lib/learning/language';

type Content = ReturnType<typeof useTopicContents>[number];
type Section = { key: string; title: string; match: (c: Content) => boolean };

const EN_SECTIONS: Section[] = [
  { key: 'class', title: 'Пройдено на уроках', match: (c) => c.topic.group === 'class' },
  { key: 'extra', title: 'Новое / не изученное', match: (c) => c.topic.group === 'extra' },
];

/** Turkish has no lessons: the self-study course goes level by level, then the user's own topics. */
const TR_SECTIONS: Section[] = [
  { key: 'level-1', title: 'Уровень 1 — самое начало', match: (c) => c.topic.level === 1 },
  { key: 'level-2', title: 'Уровень 2 — первые разговоры', match: (c) => c.topic.level === 2 },
  { key: 'level-3', title: 'Уровень 3 — увереннее (A2)', match: (c) => c.topic.level === 3 },
  { key: 'own', title: 'Мои темы и уроки', match: (c) => !c.topic.level },
];
export default function TopicsPage() {
  const contents = useTopicContents();
  const topics = useTopics();
  const addTopic = useTopicsStore((s) => s.add);
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const { lang } = useLang();

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">📚 Темы</h1>
        <button type="button" className="flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm hover:border-pink-400" onClick={() => setCreating(true)}>
          <Plus size={16} /> Новая тема
        </button>
      </div>
      {creating && (
        <TopicDialog
          heading="Новая тема"
          onClose={() => setCreating(false)}
          onSave={(values) => {
            const doc = newTopicDoc({ ...values, lang }, topics);
            addTopic(doc);
            setCreating(false);
            router.push(`/topics/${doc.id}`);
          }}
        />
      )}
      {(lang === 'tr' ? TR_SECTIONS : EN_SECTIONS).map(({ key, title, match }) => {
        const list = contents.filter(match);
        if (list.length === 0) return null;
        return (
          <section key={key} className="mb-8">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">{title}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {list.map((c) => <TopicCard key={c.topic.id} content={c} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
