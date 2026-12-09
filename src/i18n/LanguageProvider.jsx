// LANGUAGE PROVIDER
// ---------------------------------------------------------------
// Holds the chosen language and shares it with the whole app, the same
// way ProgressProvider shares progress.
//
// The choice is saved under its own localStorage key. It is a
// preference, not learning progress, so "Reset all progress" keeps it.

import { useEffect, useState } from 'react';
import { LanguageContext } from './languageContext.js';
import { DEFAULT_LANGUAGE, LANGUAGE_CODES } from './languages.js';
import { uiStrings } from './uiStrings.js';

const STORAGE_KEY = 'front2core:language';

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGE_CODES.includes(saved)) return saved;
  } catch {
    // Storage unavailable: fall through to the browser's language.
  }
  // First visit: use Malay if the browser is set to Malay, otherwise English.
  return navigator.language?.toLowerCase().startsWith('ms') ? 'ms' : DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Not critical: the app still works, it just won't remember the choice.
    }
    // Tell the browser (and screen readers) which language the page is in.
    document.documentElement.lang = language;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: uiStrings[language], // all interface text in the current language
  };

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
