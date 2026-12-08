import { describe, it, expect } from 'vitest';
import { conjugate, endingChoices, isTurkishVerb, nounForm, SUFFIX_NOUNS, Noun } from './turkishForms';

const noun = (tr: string): Noun => SUFFIX_NOUNS.find((n) => n.tr === tr)!;

describe('Turkish noun endings', () => {
  it('follows vowel harmony and hard consonants', () => {
    expect(nounForm(noun('ev'), 'where')).toBe('evde');
    expect(nounForm(noun('okul'), 'where')).toBe('okulda');
    expect(nounForm(noun('market'), 'where')).toBe('markette');
    expect(nounForm(noun('iş'), 'from')).toBe('işten');
    expect(nounForm(noun('araba'), 'to')).toBe('arabaya');
    expect(nounForm(noun('ev'), 'to')).toBe('eve');
    expect(nounForm(noun('kitap'), 'plural')).toBe('kitaplar');
    expect(nounForm(noun('gün'), 'plural')).toBe('günler');
  });

  it('softens and drops letters before a vowel', () => {
    expect(nounForm(noun('kitap'), 'to')).toBe('kitaba');
    expect(nounForm(noun('kitap'), 'where')).toBe('kitapta');
    expect(nounForm(noun('çocuk'), 'my')).toBe('çocuğum');
    expect(nounForm(noun('şehir'), 'my')).toBe('şehrim');
    expect(nounForm(noun('şehir'), 'where')).toBe('şehirde');
  });

  it('makes «мой» short after a vowel', () => {
    expect(nounForm(noun('anne'), 'my')).toBe('annem');
    expect(nounForm(noun('göz'), 'my')).toBe('gözüm');
    expect(nounForm(noun('kız'), 'my')).toBe('kızım');
  });

  it('always offers the right ending among the choices', () => {
    for (const n of SUFFIX_NOUNS) for (const c of ['plural', 'where', 'to', 'from', 'my'] as const) {
      const form = nounForm(n, c);
      const right = endingChoices(n, c).filter((e) => form.endsWith(e));
      expect(right.length, `${n.tr} ${c}`).toBeGreaterThan(0);
    }
  });
});

describe('Turkish verbs', () => {
  it('conjugates the present tense', () => {
    expect(conjugate('gelmek', 'ben', 'present')).toBe('geliyorum');
    expect(conjugate('yapmak', 'sen', 'present')).toBe('yapıyorsun');
    expect(conjugate('okumak', 'o', 'present')).toBe('okuyor');
    expect(conjugate('beklemek', 'biz', 'present')).toBe('bekliyoruz');
    expect(conjugate('anlamak', 'ben', 'present')).toBe('anlıyorum');
    expect(conjugate('söylemek', 'o', 'present')).toBe('söylüyor');
    expect(conjugate('gitmek', 'ben', 'present')).toBe('gidiyorum');
    expect(conjugate('yemek', 'ben', 'present')).toBe('yiyorum');
    expect(conjugate('yardım etmek', 'o', 'present')).toBe('yardım ediyor');
  });

  it('says «не» and asks questions in the present', () => {
    expect(conjugate('gelmek', 'ben', 'present-neg')).toBe('gelmiyorum');
    expect(conjugate('anlamak', 'ben', 'present-neg')).toBe('anlamıyorum');
    expect(conjugate('okumak', 'o', 'present-neg')).toBe('okumuyor');
    expect(conjugate('gelmek', 'sen', 'present-q')).toBe('geliyor musun?');
    expect(conjugate('gelmek', 'onlar', 'present-q')).toBe('geliyorlar mı?');
  });

  it('conjugates the past tense', () => {
    expect(conjugate('gelmek', 'ben', 'past')).toBe('geldim');
    expect(conjugate('yapmak', 'ben', 'past')).toBe('yaptım');
    expect(conjugate('gitmek', 'biz', 'past')).toBe('gittik');
    expect(conjugate('okumak', 'siz', 'past')).toBe('okudunuz');
    expect(conjugate('görmek', 'onlar', 'past')).toBe('gördüler');
    expect(conjugate('içmek', 'sen', 'past')).toBe('içtin');
  });

  it('conjugates the future tense', () => {
    expect(conjugate('gelmek', 'ben', 'future')).toBe('geleceğim');
    expect(conjugate('yapmak', 'biz', 'future')).toBe('yapacağız');
    expect(conjugate('gitmek', 'ben', 'future')).toBe('gideceğim');
    expect(conjugate('okumak', 'sen', 'future')).toBe('okuyacaksın');
    expect(conjugate('beklemek', 'siz', 'future')).toBe('bekleyeceksiniz');
    expect(conjugate('yemek', 'onlar', 'future')).toBe('yiyecekler');
  });

  it('says «могу»', () => {
    expect(conjugate('gelmek', 'ben', 'can')).toBe('gelebilirim');
    expect(conjugate('yapmak', 'sen', 'can')).toBe('yapabilirsin');
    expect(conjugate('okumak', 'biz', 'can')).toBe('okuyabiliriz');
    expect(conjugate('gitmek', 'onlar', 'can')).toBe('gidebilirler');
  });

  it('tells verbs from nouns', () => {
    expect(isTurkishVerb('gelmek')).toBe(true);
    expect(isTurkishVerb('yardım etmek')).toBe(true);
    expect(isTurkishVerb('ekmek')).toBe(false);
    expect(isTurkishVerb('kitap')).toBe(false);
  });
});
