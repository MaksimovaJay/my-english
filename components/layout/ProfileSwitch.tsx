'use client';

import { PROFILES, ProfileId, useProfileStore } from '@/lib/profile';
import { cn } from '@/lib/utils';

/** 👩 Jay / 👨 Imax: whose space is open. No password — each has their own words, lessons and progress. */
export function ProfileSwitch({ className }: { className?: string }) {
  const profile = useProfileStore((s) => s.profile);
  const switchTo = useProfileStore((s) => s.switchTo);
  return (
    <div role="group" aria-label="Кто занимается" className={cn('inline-flex rounded-full border bg-white/70 p-0.5 dark:bg-white/5', className)}>
      {(Object.keys(PROFILES) as ProfileId[]).map((p) => (
        <button
          key={p}
          type="button"
          aria-pressed={profile === p}
          className={cn(
            'rounded-full px-3 py-1 text-sm transition',
            profile === p ? 'bg-gradient-to-r from-violet-600 to-pink-500 font-semibold text-white shadow-md shadow-pink-500/20' : 'opacity-70 hover:opacity-100',
          )}
          onClick={() => switchTo(p)}
        >
          {PROFILES[p].emoji} {PROFILES[p].name}
        </button>
      ))}
    </div>
  );
}
