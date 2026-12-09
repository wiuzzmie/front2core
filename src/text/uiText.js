// INTERFACE TEXT
// ---------------------------------------------------------------
// Every piece of interface text (buttons, headings, messages) lives here,
// so wording can be changed in one place. Lesson content is NOT here;
// it lives in src/content/.
//
// Usage:
//   import { t } from '../text/uiText.js';
//   <button>{t.lesson.markComplete}</button>
//
// Rules:
//   - Text that includes a number is a function: lessonOf(1, 3) → "Lesson 1 of 3".
//   - `code` in backticks is allowed where the text is shown with <InlineText>.

export const t = {
  common: {
    phase: (n) => `Phase ${n}`,
    week: (n) => `Week ${n}`,
    minutes: (n) => `${n} min`,
    comingSoon: 'Coming soon',
    upNext: 'Up next',
  },
  layout: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    footer: 'Front2Core · From Front-End Dev to System-Aware Developer.',
  },
  nav: {
    dashboard: 'Dashboard',
    roadmap: 'Roadmap',
    progress: 'Progress',
  },
  status: {
    complete: 'Completed',
    current: 'Up next',
    open: 'Not started',
    soon: 'Coming soon',
  },
  callouts: {
    note: 'Note',
    tip: 'Tip',
    warning: 'Watch out',
    illustrative: 'Illustrative example',
  },
  code: {
    copy: 'Copy',
    copied: 'Copied ✓',
  },
  lessonSections: {
    'what-is-it': 'What is it?',
    'why-it-matters': 'Why it matters',
    'how-it-works': 'How it works',
    'in-real-projects': 'In real projects',
    example: 'Practical example',
    exercise: 'Exercise',
    checkpoint: 'Knowledge checkpoint',
    references: 'References',
  },
  lesson: {
    lessonOf: (position, total) => `Lesson ${position} of ${total}`,
    minRead: (n) => `~${n} min read`,
    weekLessons: (n) => `Week ${n} lessons`,
    onThisPage: 'On this page',
    completed: '✓ Lesson completed',
    markIncomplete: 'Mark as not complete',
    finishedTitle: 'Finished this lesson?',
    finishedHint: 'Try the exercise and checkpoint first. They are where the learning sticks.',
    markComplete: 'Mark as complete',
    stepOf: (n, total) => `Step ${n} of ${total}`,
    nextStep: 'Next',
    previousStep: 'Back',
    stepsLabel: 'Lesson steps',
    celebrate: (done, total) => `Nice work! That's ${done} of ${total} lessons done.`,
    comingSoonTitle: 'This lesson is being written.',
    comingSoonBody: 'In the meantime, review this week’s objectives or write your reflection on the week page.',
    goToWeek: (n) => `Go to Week ${n} →`,
    previous: '← Previous',
    next: 'Next →',
    nextComingSoon: 'Next · coming soon',
    pagerLabel: 'Lesson navigation',
  },
  checkpoint: {
    intro: 'These questions check understanding, not memory. Read the explanation after each answer, even when you get it right.',
    question: (n) => `Question ${n}`,
    check: 'Check answer',
    correct: 'Correct',
    incorrect: 'Not quite',
    retry: 'Try again',
    score: (correct, total) => `You answered ${correct} of ${total} correctly.`,
    retryHint: 'Retry the ones you missed after re-reading the explanation.',
  },
  exercise: {
    scenario: 'Scenario',
    tasks: 'Your tasks',
    answer: 'Your answer',
    placeholder: 'Think it through and write your answer here before looking at the suggestion…',
    saved: 'Saved automatically in this browser.',
    show: 'Show suggested answer',
    hide: 'Hide suggested answer',
    suggested: 'Suggested answer',
  },
  reflection: {
    savedHint: 'Your reflections are saved automatically in this browser.',
    savedAt: (date) => `Saved in this browser · last edited ${date}`,
  },
  dashboard: {
    eyebrow: 'Dashboard',
    title: 'Your learning journey',
    lead: '12 weeks to understand how complete software systems work, from the button you build to the server, the database and back.',
    startHere: 'Start here',
    upNext: 'Up next',
    startFirst: 'Start the first lesson →',
    continue: 'Continue learning →',
    beingWritten: 'This lesson is still being written. Meanwhile, reflect on what you have learned so far.',
    writeReflection: (n) => `Write your Week ${n} reflection`,
    courseCompleteEyebrow: 'Course complete',
    courseCompleteTitle: 'You have completed all 12 weeks. 🎉',
    reviewProgress: 'Review your progress',
    overall: 'Overall progress',
    journey: 'Your journey through the system',
    dragHint: 'Drag to rotate · double-click to reset',
    ofLessonsComplete: (total) => `of ${total} lessons complete`,
    courseProgressLabel: 'Overall course progress',
    thisWeek: (n, title) => `This week · Week ${n}: ${title}`,
    weekOverview: 'Week overview & reflection →',
  },
  roadmap: {
    eyebrow: 'Roadmap',
    title: 'The 12-week journey',
    lead: 'Six phases, each building on the last. Follow them in order, or jump to the topic you need. Nothing is locked.',
    weeksRange: (from, to) => `Weeks ${from}–${to}`,
    youAreHere: 'You are here',
    done: (completed, total) => `${completed}/${total} done`,
  },
  week: {
    objectives: 'By the end of this week you can',
    lessons: 'Lessons',
    reflection: 'Weekly reflection',
    reflectionIntro: 'Writing about what you learned helps you remember it and shows you what is still unclear. There are no wrong answers.',
    pagerLabel: 'Week navigation',
  },
  progress: {
    eyebrow: 'Progress',
    title: 'Your progress',
    lead: 'What you have completed, what is worth another look, and what you wrote along the way.',
    statLessons: 'Lessons completed',
    statCheckpoint: 'Checkpoint answers correct',
    answered: (n) => `/ ${n} answered`,
    statReflections: 'Weekly reflections',
    ofWeeks: (n) => `/ ${n} weeks`,
    byPhase: 'By phase',
    review: 'Areas to review',
    reviewEmpty: 'Nothing to review yet. Lessons with missed checkpoint questions or a skipped checkpoint will appear here.',
    missed: (n) => `${n} checkpoint question${n > 1 ? 's' : ''} missed`,
    checkpointNotFinished: 'Checkpoint not finished',
    completed: 'Completed lessons',
    completedEmpty: 'No lessons completed yet.',
    startFromDashboard: 'Start from the dashboard →',
    reflections: 'Weekly reflections',
    reflectionsEmpty: 'You haven’t written a reflection yet. Each week page has a short reflection at the bottom.',
    lastEdited: (date) => `Last edited ${date}`,
    storageTitle: 'Where is my progress saved?',
    storageBody: 'Only in this browser, on this device (using `localStorage`). Clearing your browser data or switching devices will start you from zero. Accounts and syncing may come in a later version.',
    reset: 'Reset all progress',
    resetConfirm: 'Delete all your progress, answers and reflections? This cannot be undone.',
  },
  notFound: {
    title: 'This page doesn’t exist',
    lead: 'The link may be mistyped, or the page may have moved.',
    goDashboard: 'Go to the dashboard',
    browseRoadmap: 'Browse the roadmap',
  },
};

/** Format a date for display, e.g. "8 Dec 2026". */
export function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
