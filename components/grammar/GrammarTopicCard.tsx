import { GrammarTopic } from '@/types/models';
import { ExerciseRunner } from '@/components/exercises/ExerciseRunner';
import { ListenButton } from '@/components/shared/ListenButton';
import { RichText } from '@/components/shared/RichText';

interface GrammarTopicCardProps {
  topic: GrammarTopic;
  showExercises?: boolean;
}

export function GrammarTopicCard({ topic, showExercises = true }: GrammarTopicCardProps) {
  return (
    <div className="mb-4 rounded-xl border p-4">
      <h2 className="text-lg font-bold">{topic.title}</h2>
      <RichText text={topic.explanation} className="mt-2" />
      {topic.examples.length > 0 && (
        <div className="mt-4">
          <h3 className="mb-1 text-[15px] font-bold text-violet-700 dark:text-pink-300">Примеры</h3>
          <ul className="space-y-1 text-sm">
            {topic.examples.map((ex, i) => {
              const [en, ru] = ex.split(' — ');
              return (
                <li key={i} className="flex flex-wrap items-center gap-x-1">
                  <span className="font-medium">{en}</span>
                  <ListenButton text={en} className="p-1" />
                  {ru && <span className="text-gray-500 dark:text-gray-400">— {ru}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {showExercises && topic.practiceExercises.length > 0 && (
        <div className="mt-4 border-t pt-3">
          <h3 className="mb-2 text-sm font-semibold">Практика</h3>
          {topic.practiceExercises.map((ex) => <ExerciseRunner key={ex.id} exercise={ex} />)}
        </div>
      )}
    </div>
  );
}
