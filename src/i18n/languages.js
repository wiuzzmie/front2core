// LANGUAGES
// ---------------------------------------------------------------
// Front2Core is bilingual: English ('en') and Bahasa Melayu ('ms').
// 'ms' is the standard language code for Malay (ISO 639-1).
//
// Content that exists in both languages is written as an object:
//   title: { en: 'What is a server?', ms: 'Apa itu server?' }
// localize() picks the right one, falling back to English when the
// Malay version is missing, so an untranslated item never breaks the page.

export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGES = [
  { code: 'en', shortLabel: 'EN', name: 'English', locale: 'en-GB' },
  { code: 'ms', shortLabel: 'BM', name: 'Bahasa Melayu', locale: 'ms-MY' },
];

export const LANGUAGE_CODES = LANGUAGES.map((language) => language.code);

/** Pick the text for `language` from a { en, ms } object. Plain strings pass through unchanged. */
export function localize(value, language) {
  const isTranslatable = value !== null && typeof value === 'object' && !Array.isArray(value) && 'en' in value;
  if (!isTranslatable) return value;
  return value[language] ?? value[DEFAULT_LANGUAGE];
}

/** Format a date for display in the given language, e.g. "8 Dis 2026". */
export function formatDate(isoString, language) {
  const locale = LANGUAGES.find((l) => l.code === language)?.locale;
  return new Date(isoString).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
}
