// CONTENT HELPERS
// ---------------------------------------------------------------
// The UI should read content through these functions instead of
// digging into curriculum.js directly. If we ever change how content
// is stored (e.g. load it from an API), only this file changes.

import { phases } from './curriculum.js';
import { lessonContentById } from './lessons/index.js';

/** All six phases, each containing its weeks. */
export function getPhases() {
  return phases;
}

/**
 * All weeks in order (1 → 12), each with its phase attached.
 * `flatMap` turns [[week1, week2], [week3, week4], …] into one flat list.
 */
export function getAllWeeks() {
  return phases.flatMap((phase) =>
    phase.weeks.map((week) => ({ ...week, phase })),
  );
}

/** One week by id (e.g. 'week-01'), or null if it does not exist. */
export function getWeekById(weekId) {
  return getAllWeeks().find((week) => week.id === weekId) ?? null;
}

/**
 * Every planned lesson in course order, combining:
 *   - its summary info from curriculum.js (id, title)
 *   - where it sits (week, phase, position)
 *   - whether its content has been written yet (hasContent)
 */
export function getAllLessons() {
  return getAllWeeks().flatMap((week) =>
    week.lessons.map((lessonInfo, index) => ({
      ...lessonInfo,
      week,
      phase: week.phase,
      positionInWeek: index + 1,
      hasContent: lessonInfo.id in lessonContentById,
      estimatedMinutes: lessonContentById[lessonInfo.id]?.estimatedMinutes ?? null,
    })),
  );
}

/** The lessons of one week, in order. */
export function getLessonsForWeek(weekId) {
  return getAllLessons().filter((lesson) => lesson.week.id === weekId);
}

/**
 * The lessons just before and after the given one, in course order.
 * Used for "← Previous" / "Next →" links. Either can be null.
 */
export function getAdjacentLessons(lessonId) {
  const lessons = getAllLessons();
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}

/**
 * Everything needed to show one lesson page: curriculum info plus the
 * full written content (sections, exercise, checkpoint, references).
 * `content` is null if the lesson is not written yet.
 * Returns null if the id is unknown.
 */
export function getLessonById(lessonId) {
  const lesson = getAllLessons().find((item) => item.id === lessonId);
  if (!lesson) return null;

  return {
    ...lesson,
    content: lessonContentById[lessonId] ?? null,
  };
}
