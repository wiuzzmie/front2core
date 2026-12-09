// The 8 parts of every lesson, in order.
// Used by LessonPage (to render the sections) and by the
// "On this page" table of contents, so both always match.
//
// `id`  → the HTML id, used for links like  /lessons/xyz#how-it-works.
//         Section titles are interface text: see `lessonSections` in i18n/uiStrings.js.
// `key` → the field name inside lesson.sections (parts 1–5 only)
// `icon` → a small emoji shown in the lesson stepper (decorative only)

export const LESSON_SECTIONS = [
  { id: 'what-is-it', key: 'whatIsIt', icon: '💡' },
  { id: 'why-it-matters', key: 'whyItMatters', icon: '🎯' },
  { id: 'how-it-works', key: 'howItWorks', icon: '⚙️' },
  { id: 'in-real-projects', key: 'inRealProjects', icon: '🏗️' },
  { id: 'example', key: 'example', icon: '🔍' },
  { id: 'exercise', icon: '✍️' },
  { id: 'checkpoint', icon: '✅' },
  { id: 'references', icon: '📚' },
];
