// PROGRESS STORAGE
// ---------------------------------------------------------------
// The ONLY file that reads or writes the browser's localStorage.
//
// Why keep it in one place? If we later save progress to a back-end
// (a real API + database), we only rewrite this file. The rest of
// the app keeps calling loadProgress() / saveProgress() unchanged.
//
// localStorage only stores text, so we convert our object to a JSON
// string when saving (JSON.stringify) and back when loading (JSON.parse).

const STORAGE_KEY = 'front2core:progress';

// Bump this number if the shape of the data ever changes, so old
// saved data can be detected (and migrated or reset).
const STORAGE_VERSION = 1;

/** The progress of a brand-new learner. */
export function createEmptyProgress() {
  return {
    version: STORAGE_VERSION,
    completedLessons: {},   // { [lessonId]: '2026-12-08T10:00:00.000Z' }  (when it was completed)
    checkpointAnswers: {},  // { [lessonId]: { [questionId]: chosenOptionIndex } }
    exerciseNotes: {},      // { [lessonId]: 'the learner’s own answer' }
    reflections: {},        // { [weekId]: { answers: { 0: '…', 1: '…' }, updatedAt: '…' } }
  };
}

export function loadProgress() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return createEmptyProgress();

    const parsed = JSON.parse(saved);
    if (parsed.version !== STORAGE_VERSION) return createEmptyProgress();

    // Merge with an empty object so any newly added fields always exist.
    return { ...createEmptyProgress(), ...parsed };
  } catch (error) {
    // Corrupted data or storage blocked (e.g. some private browsing modes).
    console.warn('Could not load saved progress. Starting fresh.', error);
    return createEmptyProgress();
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    // Storage can be full or disabled. The app still works, it just won't remember.
    console.warn('Could not save progress.', error);
  }
}

export function clearProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing useful to do if storage is unavailable.
  }
}
