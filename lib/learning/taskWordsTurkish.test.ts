import { describe, it, expect } from 'vitest';
import { knownWordSet, newTaskWords, taskSentences } from './taskWords';

const TASK = `1. Metni okuyun.
Bugün Ayşe İstanbul'da yaşıyor. Her sabah arkadaşıyla kahve içiyor.
Arkadaşları çok güzel. Evde iki kedisi var. Kitabı masada.
Soruları cevaplayın: Ayşe nerede yaşıyor?`;

const KNOWN = ['yaşamak', 'içmek', 'kahve', 'ev', 'kedi', 'kitap', 'masa', 'güzel', 'sabah', 'bugün'];

describe('Turkish tasks', () => {
  it('knows a word with endings on it, and skips names and instructions', () => {
    // yaşıyor ← yaşamak, içiyor ← içmek, Evde ← ev, kedisi ← kedi, Kitabı ← kitap, masada ← masa
    expect(newTaskWords(TASK, knownWordSet(KNOWN, 'tr'), 'tr')).toEqual(['arkadaşıyla']);
  });

  it('gives one new word for its many forms', () => {
    const words = newTaskWords('Evim büyük. Evde kedi var. Eve gidiyorum. Evler güzel.', knownWordSet(['büyük', 'kedi', 'gitmek', 'güzel'], 'tr'), 'tr');
    expect(words).toHaveLength(1);
    expect(['eve', 'evim', 'evde', 'evler']).toContain(words[0]);
  });

  it('does not take a short word for the beginning of a longer one', () => {
    expect(newTaskWords('Bir elma istiyorum.', knownWordSet(['el', 'istemek'], 'tr'), 'tr')).toEqual(['elma']);
  });

  it('keeps Turkish letters inside words', () => {
    expect(newTaskWords('Çocuğum şimdi uyuyor.', knownWordSet(['uyumak'], 'tr'), 'tr')).toEqual(['çocuğum']);
    expect(newTaskWords('Çocuğum şimdi uyuyor.', knownWordSet(['uyumak', 'çocuk'], 'tr'), 'tr')).toEqual([]);
  });

  it('takes Turkish sentences, not the instructions', () => {
    expect(taskSentences(TASK, 'tr')).toEqual([
      "Bugün Ayşe İstanbul'da yaşıyor.",
      'Her sabah arkadaşıyla kahve içiyor.',
      'Arkadaşları çok güzel.',
      'Evde iki kedisi var.',
    ]);
  });
});
