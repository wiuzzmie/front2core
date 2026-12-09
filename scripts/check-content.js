// Runs the content validator from the terminal and prints a report.
// Usage:  npm run check:content
//
// This runs in Node.js (not the browser). It works because our content
// files are plain JavaScript with no JSX or CSS imports.

import { phases } from '../src/content/curriculum.js';
import { lessonContentById } from '../src/content/lessons/index.js';
import { validateContent } from '../src/content/validateContent.js';

const { errors, warnings } = validateContent(phases, lessonContentById);

// Summary of how much content exists
const weeks = phases.flatMap((phase) => phase.weeks);
const plannedLessons = weeks.flatMap((week) => week.lessons);
const written = Object.values(lessonContentById);
const published = written.filter((lesson) => lesson.en.status === 'published');
const translated = written.filter((lesson) => lesson.ms);

console.log('\nFront2Core content check');
console.log('────────────────────────');
console.log(`Phases:   ${phases.length}`);
console.log(`Weeks:    ${weeks.length}`);
console.log(`Lessons:  ${written.length} written (${published.length} published) of ${plannedLessons.length} planned`);
console.log(`BM:       ${translated.length} of ${written.length} written lessons translated\n`);

warnings.forEach((message) => console.log(`⚠  ${message}`));
errors.forEach((message) => console.log(`✗  ${message}`));

if (errors.length > 0) {
  console.log(`\n${errors.length} error(s) found.\n`);
  process.exit(1); // a non-zero exit code tells npm the check failed
}

console.log(`✓ Content is valid${warnings.length ? ` (${warnings.length} warning(s))` : ''}.\n`);
