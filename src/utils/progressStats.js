// PROGRESS CALCULATIONS
// ---------------------------------------------------------------
// Pure functions: they take data in and return a result, without
// reading React state or localStorage themselves. That makes them
// easy to understand and easy to test (see progressStats.test.js).

/** Turns a fraction into a whole-number percentage (0 when total is 0). */
export function toPercent(done, total) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

/**
 * How many of the given lessons are complete.
 * @param {Array<{id: string}>} lessons
 * @param {Object} completedLessons - { [lessonId]: dateString }
 */
export function getCompletionStats(lessons, completedLessons) {
  const completed = lessons.filter((lesson) => lesson.id in completedLessons).length;
  return { completed, total: lessons.length, percent: toPercent(completed, lessons.length) };
}

/** Completion stats for each phase, in order. */
export function getPhaseStats(phases, completedLessons) {
  return phases.map((phase) => {
    const lessons = phase.weeks.flatMap((week) => week.lessons);
    return { phase, ...getCompletionStats(lessons, completedLessons) };
  });
}

/**
 * The learner's "current" lesson: the first one, in course order,
 * that is not complete yet. Returns null when everything is done.
 * We don't lock weeks or use calendar dates. Learners may jump ahead,
 * but this tells them where the natural next step is.
 */
export function getCurrentLesson(allLessons, completedLessons) {
  return allLessons.find((lesson) => !(lesson.id in completedLessons)) ?? null;
}

/**
 * Which state to show for a lesson in a list (see components/ui/StatusIcon).
 * Returns 'complete' | 'soon' | 'current' | 'open'.
 */
export function getLessonStatus(lesson, completedLessons, currentLessonId) {
  if (lesson.id in completedLessons) return 'complete';
  if (!lesson.hasContent) return 'soon';
  if (lesson.id === currentLessonId) return 'current';
  return 'open';
}

/**
 * Score for one lesson's checkpoint.
 * @param {Array} questions - lesson.checkpoint
 * @param {Object} answers  - { [questionId]: chosenOptionIndex }
 */
export function getCheckpointScore(questions, answers = {}) {
  const answered = questions.filter((q) => q.id in answers);
  const correct = answered.filter((q) => answers[q.id] === q.correctIndex);
  return { answered: answered.length, correct: correct.length, total: questions.length };
}
