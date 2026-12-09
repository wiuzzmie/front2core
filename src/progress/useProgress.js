// useProgress(): the hook components use to read and update progress.
//
// Example:
//   const { isLessonComplete, markLessonComplete } = useProgress();

import { useContext } from 'react';
import { ProgressContext } from './progressContext.js';

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    // A clear message beats a confusing "cannot read properties of null".
    throw new Error('useProgress() must be used inside <ProgressProvider>.');
  }
  return context;
}
