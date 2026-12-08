import { LANGS, currentLang } from '@/lib/learning/language';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Speaks in the language being studied unless another one is given. */
export function speak(text: string, lang: string = LANGS[currentLang()].speech): void {
  if (!isSpeechSupported()) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
