import { create } from 'zustand';
import type { Remote } from '@/lib/sync/remote';

/**
 * Who is studying on this device. No passwords: just two separate spaces (words, lessons, progress),
 * so Jay and Imax can study at their own level. Jay's space is the original one (no prefix),
 * so her existing data stays exactly where it was.
 */
export type ProfileId = 'jay' | 'imax';

export interface ProfileInfo {
  emoji: string;
  name: string;
  /** Language a fresh device opens in for this person. */
  defaultLang: 'en' | 'tr';
}

export const PROFILES: Record<ProfileId, ProfileInfo> = {
  jay: { emoji: '👩', name: 'Jay', defaultLang: 'en' },
  imax: { emoji: '👨', name: 'Imax', defaultLang: 'tr' },
};

export const PROFILE_KEY = 'mjay-profile';

function isProfile(v: unknown): v is ProfileId {
  return v === 'jay' || v === 'imax';
}

/** Read straight from the device each time, so storage works even before React starts. */
export function currentProfile(): ProfileId {
  if (typeof window === 'undefined') return 'jay';
  const saved = window.localStorage.getItem(PROFILE_KEY);
  return isProfile(saved) ? saved : 'jay';
}

/** Where a collection lives for the current person: Jay's keeps its old name, others get «imax/…». */
export function profileCollection(name: string, profile: ProfileId = currentProfile()): string {
  return profile === 'jay' ? name : `${profile}/${name}`;
}

/** A device setting kept separately per person (Jay keeps the old key). */
export function profileKey(key: string, profile: ProfileId = currentProfile()): string {
  return profile === 'jay' ? key : `${key}@${profile}`;
}

/** The shared Supabase table seen through one person's space. */
export function profileRemote(remote: Remote, profile: ProfileId = currentProfile()): Remote {
  const prefix = profile === 'jay' ? '' : `${profile}/`;
  const mine = (collection: string) => (prefix ? collection.startsWith(prefix) : !collection.includes('/'));
  return {
    async pullAll() {
      return (await remote.pullAll())
        .filter((d) => mine(d.collection))
        .map((d) => ({ ...d, collection: d.collection.slice(prefix.length) }));
    },
    upsert: (docs, opts) => remote.upsert(docs.map((d) => ({ ...d, collection: prefix + d.collection })), opts),
    remove: (collection, id, opts) => remote.remove(prefix + collection, id, opts),
  };
}

interface ProfileState {
  profile: ProfileId;
  hydrate: () => void;
  /** Switching reloads the app so every store and the sync start over in the other space. */
  switchTo: (profile: ProfileId) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: 'jay',
  hydrate: () => set({ profile: currentProfile() }),
  switchTo: (profile) => {
    if (typeof window === 'undefined' || profile === currentProfile()) return;
    window.localStorage.setItem(PROFILE_KEY, profile);
    set({ profile });
    window.location.reload();
  },
}));
