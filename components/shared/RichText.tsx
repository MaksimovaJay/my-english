import { cn } from '@/lib/utils';

/** One line: «## heading», «✔ right», «✘ wrong», «💡 tip» or plain text. */
function RichLine({ line }: { line: string }) {
  if (line.startsWith('## ')) {
    return <h3 className="mt-4 text-[15px] font-bold text-violet-700 first:mt-0 dark:text-pink-300">{line.slice(3)}</h3>;
  }
  if (!line.trim()) return <div className="h-2" />;
  return (
    <p
      className={cn(
        'leading-relaxed',
        line.startsWith('✔') && 'font-medium text-green-700 dark:text-green-300',
        line.startsWith('✘') && 'text-red-600 dark:text-red-300',
        line.startsWith('💡') && 'mt-1 rounded-lg bg-amber-50 px-2 py-1 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200',
      )}
    >
      {line}
    </p>
  );
}

/** Rules and tasks written as plain text, with a few markers for structure (see RichLine). */
export function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn('text-sm text-gray-700 dark:text-gray-200', className)}>
      {text.split('\n').map((line, i) => <RichLine key={i} line={line} />)}
    </div>
  );
}
