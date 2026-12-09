// PROGRESS PROVIDER
// ---------------------------------------------------------------
// Holds the learner's progress in React state and shares it with
// the whole app through Context. Wrap the app in <ProgressProvider>
// once (see App.jsx); any component can then call useProgress().
//
// Data flow:
//   localStorage ──load once──▶ state ──every change──▶ localStorage

import { useEffect, useState } from 'react';
import { ProgressContext } from './progressContext.js';
import {
  clearProgress,
  createEmptyProgress,
  loadProgress,
  saveProgress,
} from './progressStorage.js';

export function ProgressProvider({ children }) {
  // Passing the function (not calling it) means loadProgress runs only
  // on the first render, not on every re-render. This is "lazy initial state".
  const [progress, setProgress] = useState(loadProgress);

  // Whenever progress changes, save it.
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // ── Actions ──
  // Each one uses the "updater" form setProgress(current => next) and
  // returns a NEW object instead of changing the old one. React only
  // notices a change when it receives a new object.

  function markLessonComplete(lessonId) {
    setProgress((current) => ({
      ...current,
      completedLessons: { ...current.completedLessons, [lessonId]: new Date().toISOString() },
    }));
  }

  function markLessonIncomplete(lessonId) {
    setProgress((current) => {
      const completedLessons = { ...current.completedLessons };
      delete completedLessons[lessonId];
      return { ...current, completedLessons };
    });
  }

  function saveCheckpointAnswer(lessonId, questionId, optionIndex) {
    setProgress((current) => ({
      ...current,
      checkpointAnswers: {
        ...current.checkpointAnswers,
        [lessonId]: { ...current.checkpointAnswers[lessonId], [questionId]: optionIndex },
      },
    }));
  }

  function clearCheckpointAnswer(lessonId, questionId) {
    setProgress((current) => {
      const lessonAnswers = { ...current.checkpointAnswers[lessonId] };
      delete lessonAnswers[questionId];
      return {
        ...current,
        checkpointAnswers: { ...current.checkpointAnswers, [lessonId]: lessonAnswers },
      };
    });
  }

  function saveExerciseNote(lessonId, text) {
    setProgress((current) => ({
      ...current,
      exerciseNotes: { ...current.exerciseNotes, [lessonId]: text },
    }));
  }

  function saveReflection(weekId, promptIndex, text) {
    setProgress((current) => ({
      ...current,
      reflections: {
        ...current.reflections,
        [weekId]: {
          answers: { ...current.reflections[weekId]?.answers, [promptIndex]: text },
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  }

  function resetProgress() {
    clearProgress();
    setProgress(createEmptyProgress());
  }

  const value = {
    progress,
    isLessonComplete: (lessonId) => lessonId in progress.completedLessons,
    markLessonComplete,
    markLessonIncomplete,
    saveCheckpointAnswer,
    clearCheckpointAnswer,
    saveExerciseNote,
    saveReflection,
    resetProgress,
  };

  // React 19 lets us render the context directly as a provider
  // (older tutorials write <ProgressContext.Provider value={…}>).
  return <ProgressContext value={value}>{children}</ProgressContext>;
}
