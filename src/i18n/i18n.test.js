import { describe, expect, it } from 'vitest';
import { localize } from './languages.js';
import { uiStrings } from './uiStrings.js';

// Lists every key path in a nested object, e.g. ['nav.dashboard', 'lesson.lessonOf', …]
function keyPaths(object, prefix = '') {
  return Object.entries(object).flatMap(([key, value]) =>
    value && typeof value === 'object' ? keyPaths(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  );
}

describe('uiStrings', () => {
  it('has exactly the same keys in English and Bahasa Melayu', () => {
    expect(keyPaths(uiStrings.ms).sort()).toEqual(keyPaths(uiStrings.en).sort());
  });

  it('uses functions in the same places in both languages', () => {
    const typeOf = (lang, path) => typeof path.split('.').reduce((obj, key) => obj[key], uiStrings[lang]);
    keyPaths(uiStrings.en).forEach((path) => {
      expect(typeOf('ms', path), path).toBe(typeOf('en', path));
    });
  });
});

describe('localize', () => {
  it('picks the requested language', () => {
    expect(localize({ en: 'Week', ms: 'Minggu' }, 'ms')).toBe('Minggu');
  });
  it('falls back to English when the translation is missing', () => {
    expect(localize({ en: 'Week' }, 'ms')).toBe('Week');
  });
  it('returns plain values unchanged', () => {
    expect(localize('id-123', 'ms')).toBe('id-123');
    expect(localize(['a'], 'ms')).toEqual(['a']);
  });
});
