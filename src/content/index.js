// CONTENT HELPERS
// ---------------------------------------------------------------
// The UI should read content through these functions instead of
// digging into curriculum.js directly. If we ever change how content
// is stored (e.g. load it from an API), only this file changes.
//
// Every function takes a `language` ('en' or 'ms') and returns text
// already translated, so pages can simply show `lesson.title`.
// IDs are never translated: progress is saved by id, so it is shared
// between both languages.

import { phases } from './curriculum.js';
import { lessonContentById } from './lessons/index.js';
import { DEFAULT_LANGUAGE, localize } from '../i18n/languages.js';

// Turn one phase (with { en, ms } text) into plain text for `language`.
function localizePhase(phase, language) {
  return {
    ...phase,
    title: localize(phase.title, language),
    summary: localize(phase.summary, language),
    weeks: phase.weeks.map((week) => ({
      ...week,
      title: localize(week.title, language),
      summary: localize(week.summary, language),
      objectives: localize(week.objectives, language),
      reflectionPrompts: localize(week.reflectionPrompts, language),
      lessons: week.lessons.map((lesson) => ({ ...lesson, title: localize(lesson.title, language) })),
    })),
  };
}

/** All six phases, each containing its weeks, in `language`. */
export function getPhases(language = DEFAULT_LANGUAGE) {
  return phases.map((phase) => localizePhase(phase, language));
}

/**
 * All weeks in order (1 → 12), each with its phase attached.
 * `flatMap` turns [[week1, week2], [week3, week4], …] into one flat list.
 */
export function getAllWeeks(language = DEFAULT_LANGUAGE) {
  return getPhases(language).flatMap((phase) =>
    phase.weeks.map((week) => ({ ...week, phase })),
  );
}

/** One week by id (e.g. 'week-01'), or null if it does not exist. */
export function getWeekById(weekId, language = DEFAULT_LANGUAGE) {
  return getAllWeeks(language).find((week) => week.id === weekId) ?? null;
}

/**
 * Every planned lesson in course order, combining:
 *   - its summary info from curriculum.js (id, title)
 *   - where it sits (week, phase, position)
 *   - whether its content has been written yet (hasContent)
 */
export function getAllLessons(language = DEFAULT_LANGUAGE) {
  return getAllWeeks(language).flatMap((week) =>
    week.lessons.map((lessonInfo, index) => ({
      ...lessonInfo,
      week,
      phase: week.phase,
      positionInWeek: index + 1,
      hasContent: lessonInfo.id in lessonContentById,
      estimatedMinutes: lessonContentById[lessonInfo.id]?.en.estimatedMinutes ?? null,
    })),
  );
}

/** The lessons of one week, in order. */
export function getLessonsForWeek(weekId, language = DEFAULT_LANGUAGE) {
  return getAllLessons(language).filter((lesson) => lesson.week.id === weekId);
}

/**
 * The lessons just before and after the given one, in course order.
 * Used for "← Previous" / "Next →" links. Either can be null.
 */
export function getAdjacentLessons(lessonId, language = DEFAULT_LANGUAGE) {
  const lessons = getAllLessons(language);
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}

/**
 * Everything needed to show one lesson page: curriculum info plus the
 * full written content (sections, exercise, checkpoint, references).
 * Returns null if the id is unknown.
 *
 *   content          → the lesson in `language`, or in English if it is
 *                      not translated yet; null if not written at all
 *   contentLanguage  → the language `content` is actually in, so the page
 *                      can show "not translated yet" when they differ
 */
export function getLessonById(lessonId, language = DEFAULT_LANGUAGE) {
  const lesson = getAllLessons(language).find((item) => item.id === lessonId);
  if (!lesson) return null;

  const translations = lessonContentById[lessonId];
  const contentLanguage = translations?.[language] ? language : DEFAULT_LANGUAGE;

  return {
    ...lesson,
    content: translations?.[contentLanguage] ?? null,
    contentLanguage,
  };
}
