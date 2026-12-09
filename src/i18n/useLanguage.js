// useLanguage(): read or change the current language.
//
// Example:
//   const { t, language, setLanguage } = useLanguage();
//   <button>{t.lesson.markComplete}</button>

import { useContext } from 'react';
import { LanguageContext } from './languageContext.js';

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage() must be used inside <LanguageProvider>.');
  }
  return context;
}
