import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { detectReliableLocale } from '../src/languageDetector';

test('an English heading with Latin words stays English (issue #18)', () => {
  for (const heading of [
    '1.2 Fold-transversal cultivation (Sahay et al.)',
    'Surface code distillation (Litinski et al.)',
  ]) {
    assert.equal(detectReliableLocale(heading, 'en-US'), undefined, heading);
  }
});

test('a German heading with Latin words stays German', () => {
  assert.equal(detectReliableLocale('Diskussion der Resultate', 'de-DE'), undefined);
});

test('a real foreign sentence still switches the language', () => {
  assert.equal(detectReliableLocale('La culture des états magiques est une technique importante.', 'en-US'), 'fr-FR');
  assert.equal(detectReliableLocale('Die Ergebnisse zeigen eine deutliche Verbesserung.', 'en-US'), 'de-DE');
  assert.equal(detectReliableLocale('The function returns the concatenation of both arrays.', 'de-DE'), 'en-US');
});

// The system voice picks its language with the stop-word guess in media/reader.js,
// lifted out of the file here. The bundled test sits in .test-dist/.
const src = fs.readFileSync(path.join(__dirname, '..', 'media', 'reader.js'), 'utf8');
const start = src.indexOf('  /* ---------------- language heuristic');
const end = src.indexOf('  /* ---------------- sentence wrapping');
assert.ok(start >= 0 && end > start, 'language heuristic not found in media/reader.js');
const detectLang = new Function(src.slice(start, end) + '\nreturn detectLang;')() as (text: string, cur: string) => string;

test('system voice: one French word does not make an English heading French (issue #18)', () => {
  assert.equal(detectLang('1.2 Fold-transversal cultivation (Sahay et al.)', 'en'), 'en');
});

test('system voice: a heading without stop words keeps the document language', () => {
  assert.equal(detectLang('Einleitung', 'de'), 'de');
});

test('system voice: a real foreign sentence still switches the language', () => {
  assert.equal(detectLang('Bonjour, je m\'appelle Marie et j\'habite à Paris.', 'en'), 'fr');
  assert.equal(detectLang('Dies ist ein deutscher Satz über das Wetter.', 'en'), 'de');
  assert.equal(detectLang('This is a plain English sentence about the weather.', 'de'), 'en');
});
