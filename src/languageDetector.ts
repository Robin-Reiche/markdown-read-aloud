import { eld } from 'eld/small';
import voicesData from './data/voices.json';
import { stripForDetection } from './markdown/normalize';

// Same map as localeForLang in voices.ts, read here directly because voices.ts
// needs vscode and the unit tests load this module without it.
const langDefaultLocale: Record<string, string> = voicesData.langDefaultLocale;
const localeForLang = (lang: string): string | undefined => langDefaultLocale[lang.toLowerCase()];

/**
 * Detect the document language from its markdown source and map it to a BCP-47
 * locale we have a voice for. Returns the fallback locale when detection is
 * unreliable or the language isn't supported.
 */
export function detectLocale(source: string, fallbackLocale: string): { locale: string; lang?: string; reliable: boolean } {
  const sample = stripForDetection(source).slice(0, 2000);
  if (sample.length < 12) return { locale: fallbackLocale, reliable: false };
  try {
    const r = eld.detect(sample);
    const reliable = r.isReliable();
    if (r.language) {
      const loc = localeForLang(r.language);
      if (loc) return { locale: loc, lang: r.language, reliable };
    }
  } catch {
    /* ignore */
  }
  return { locale: fallbackLocale, reliable: false };
}

// A block leaves the language the reader is in only when the new language scores
// this much higher. eld rates many short English headings a few percent more
// French or Catalan ("1.2 Fold-transversal cultivation (Sahay et al.)": fr 0.697,
// en 0.654, issue #18), while real foreign sentences beat it by 30 % and more.
// eld's own isReliable() cannot catch this: its margin check compares the top
// score against the second language's index, not its score.
const SWITCH_RATIO = 1.2;

/**
 * Detect the locale of a single block of clean prose, but only return one when
 * the detection is reliable and maps to a supported voice. Short/ambiguous
 * blocks return undefined so the caller can keep the surrounding language.
 * With `currentLocale`, a different language must clearly outscore the current one.
 */
export function detectReliableLocale(text: string, currentLocale?: string): string | undefined {
  const sample = text.trim();
  if (sample.length < 18) return undefined;
  try {
    const r = eld.detect(sample);
    if (r.language && r.isReliable()) {
      const current = currentLocale?.split('-')[0].toLowerCase();
      if (current && current !== r.language) {
        const scores = r.getScores();
        if ((scores[current] || 0) * SWITCH_RATIO > scores[r.language]) return undefined;
      }
      return localeForLang(r.language);
    }
  } catch {
    /* ignore */
  }
  return undefined;
}
