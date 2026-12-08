import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { PROFILE_KEY, currentProfile, profileCollection, profileKey, profileRemote, useProfileStore } from './profile';
import { localStorageAdapter } from '@/lib/storage/localStorageAdapter';
import { useLanguageStore, LANG_KEY } from '@/lib/learning/language';
import { ProfileSwitch } from '@/components/layout/ProfileSwitch';
import { Remote, RemoteDoc } from '@/lib/sync/remote';

const asImax = () => window.localStorage.setItem(PROFILE_KEY, 'imax');

describe('profiles: Jay and Imax', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => {
    window.localStorage.clear();
    useProfileStore.setState({ profile: 'jay' });
    useLanguageStore.setState({ lang: 'en' });
  });

  it('opens Jay by default, keeping her old storage names', () => {
    expect(currentProfile()).toBe('jay');
    expect(profileCollection('words')).toBe('words');
    expect(profileKey(LANG_KEY)).toBe(LANG_KEY);
  });

  it('keeps Jay and Imax words apart on the device', () => {
    localStorageAdapter.set('words', { id: 'jay-word' });
    asImax();
    expect(localStorageAdapter.list('words')).toEqual([]);
    localStorageAdapter.set('words', { id: 'imax-word' });
    expect(window.localStorage.getItem('mjay-english:imax/words')).toContain('imax-word');
    window.localStorage.setItem(PROFILE_KEY, 'jay');
    expect(localStorageAdapter.list('words')).toEqual([{ id: 'jay-word' }]);
  });

  it('syncs each person only with their own part of the cloud', async () => {
    const cloud: RemoteDoc[] = [
      { collection: 'words', id: 'a', data: { id: 'a' } },
      { collection: 'imax/words', id: 'b', data: { id: 'b' } },
    ];
    const base: Remote = { pullAll: async () => cloud, upsert: vi.fn(async () => {}), remove: vi.fn(async () => {}) };

    expect(await profileRemote(base, 'jay').pullAll()).toEqual([cloud[0]]);
    expect(await profileRemote(base, 'imax').pullAll()).toEqual([{ collection: 'words', id: 'b', data: { id: 'b' } }]);

    await profileRemote(base, 'imax').upsert([{ collection: 'lessons', id: 'l1', data: { id: 'l1' } }]);
    expect(base.upsert).toHaveBeenCalledWith([{ collection: 'imax/lessons', id: 'l1', data: { id: 'l1' } }], undefined);
    await profileRemote(base, 'imax').remove('lessons', 'l1');
    expect(base.remove).toHaveBeenCalledWith('imax/lessons', 'l1', undefined);
    await profileRemote(base, 'jay').remove('lessons', 'l2');
    expect(base.remove).toHaveBeenCalledWith('lessons', 'l2', undefined);
  });

  it('opens Imax in Turkish, and remembers each person’s language separately', () => {
    asImax();
    useLanguageStore.getState().hydrate();
    expect(useLanguageStore.getState().lang).toBe('tr');
    useLanguageStore.getState().setLang('en');
    window.localStorage.setItem(PROFILE_KEY, 'jay');
    useLanguageStore.getState().hydrate();
    expect(useLanguageStore.getState().lang).toBe('en');
    expect(window.localStorage.getItem(`${LANG_KEY}@imax`)).toBe('en');
  });

  it('switches to Imax from the Jay / Imax buttons', () => {
    render(<ProfileSwitch />);
    const group = screen.getByRole('group', { name: 'Кто занимается' });
    expect(within(group).getByRole('button', { name: /Jay/ })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(within(group).getByRole('button', { name: /Imax/ }));
    expect(window.localStorage.getItem(PROFILE_KEY)).toBe('imax');
    expect(useProfileStore.getState().profile).toBe('imax');
  });
});
