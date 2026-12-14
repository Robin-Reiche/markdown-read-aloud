import { test } from 'node:test';
import * as assert from 'node:assert/strict';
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
