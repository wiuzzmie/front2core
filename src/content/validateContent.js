// CONTENT VALIDATOR
// ---------------------------------------------------------------
// Checks that curriculum and lesson files follow the rules in
// content/README.md. It is a "pure function": it receives data and
// returns a list of problems, without printing or changing anything.
// That makes it easy to run from a script now and from tests too.
//
// Run it with:  npm run check:content
//
// Errors   = must be fixed (broken content, mismatched translations).
// Warnings = should be fixed (e.g. a missing Bahasa Melayu translation).

const SECTION_KEYS = ['whatIsIt', 'whyItMatters', 'howItWorks', 'inRealProjects', 'example'];
const STATUSES = ['draft', 'published'];
const CALLOUT_VARIANTS = ['note', 'tip', 'warning', 'illustrative'];

// What each block type must contain. Returns an error message, or null if the block is OK.
const blockRules = {
  paragraph: (b) => (isText(b.text) ? null : 'needs "text"'),
  heading: (b) => (isText(b.text) ? null : 'needs "text"'),
  list: (b) => (isTextArray(b.items) ? null : 'needs a non-empty "items" array of strings'),
  table: (b) => {
    // Headers are strings; an empty corner cell ('') is allowed for comparison tables.
    const validHeaders =
      Array.isArray(b.headers) && b.headers.length > 0 &&
      b.headers.every((h) => typeof h === 'string') && b.headers.some(isText);
    if (!validHeaders) return 'needs a "headers" array of strings';
    if (!Array.isArray(b.rows) || b.rows.length === 0) return 'needs a "rows" array';
    const badRow = b.rows.find((row) => !Array.isArray(row) || row.length !== b.headers.length);
    return badRow ? 'every row must have the same number of cells as "headers"' : null;
  },
  code: (b) => (isText(b.code) && isText(b.language) ? null : 'needs "language" and "code"'),
  flow: (b) =>
    Array.isArray(b.steps) && b.steps.length >= 2 && b.steps.every((s) => isText(s.label))
      ? null
      : 'needs at least 2 "steps", each with a "label"',
  callout: (b) => {
    if (!CALLOUT_VARIANTS.includes(b.variant)) return `"variant" must be one of: ${CALLOUT_VARIANTS.join(', ')}`;
    return isText(b.text) ? null : 'needs "text"';
  },
};

function isText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isTextArray(value) {
  return Array.isArray(value) && value.length > 0 && value.every(isText);
}

// Only **bold** and `code` are supported. A leftover single * is probably
// an attempt at *italic* that would show up as a literal asterisk.
function hasUnsupportedInline(text) {
  return typeof text === 'string' && text.replace(/\*\*/g, '').replace(/`[^`]*`/g, '').includes('*');
}

// How many "items" a block has, used to compare translations.
function blockShape(block) {
  return `${block?.type}:${block?.items?.length ?? block?.rows?.length ?? block?.steps?.length ?? ''}`;
}

/**
 * @param {Array} phases - from curriculum.js
 * @param {Object} lessonContentById - from lessons/index.js: { [id]: { en, ms? } }
 * @returns {{ errors: string[], warnings: string[] }}
 */
export function validateContent(phases, lessonContentById) {
  const errors = [];
  const warnings = [];
  const seenIds = new Set();
  const curriculumLessonIds = new Set();

  function checkUniqueId(id, where) {
    if (!isText(id)) errors.push(`${where}: missing "id"`);
    else if (seenIds.has(id)) errors.push(`${where}: duplicate id "${id}"`);
    else seenIds.add(id);
  }

  // A bilingual curriculum field: { en: text, ms?: text } or { en: [texts], ms?: [texts] }
  function checkTranslated(value, where, { list = false } = {}) {
    const isValid = list ? isTextArray : isText;
    if (!value || !isValid(value.en)) {
      errors.push(`${where}: needs English text in "en"`);
      return;
    }
    if (value.ms === undefined) {
      warnings.push(`${where}: missing Bahasa Melayu translation ("ms")`);
    } else if (!isValid(value.ms)) {
      errors.push(`${where}: "ms" is empty or invalid`);
    } else if (list && value.ms.length !== value.en.length) {
      errors.push(`${where}: "en" has ${value.en.length} items but "ms" has ${value.ms.length}`);
    }
  }

  function checkBlocks(blocks, where) {
    if (!Array.isArray(blocks) || blocks.length === 0) {
      errors.push(`${where}: must be a non-empty array of blocks`);
      return;
    }
    blocks.forEach((block, i) => {
      const label = `${where}[${i}]`;
      const rule = blockRules[block?.type];
      if (!rule) {
        errors.push(`${label}: unknown block type "${block?.type}"`);
        return;
      }
      const problem = rule(block);
      if (problem) errors.push(`${label} (${block.type}): ${problem}`);

      const texts = [block.text, block.title, ...(block.items ?? []), ...(block.rows ?? []).flat()];
      if (texts.some(hasUnsupportedInline)) {
        warnings.push(`${label}: contains a single "*". Only **bold** and \`code\` are supported`);
      }
    });
  }

  // Checks one language version of a lesson on its own.
  function checkLesson(lesson, id, where) {
    if (lesson.id !== id) errors.push(`${where}: "id" must be "${id}"`);
    if (!STATUSES.includes(lesson.status)) errors.push(`${where}: "status" must be 'draft' or 'published'`);
    if (!(lesson.estimatedMinutes > 0)) errors.push(`${where}: "estimatedMinutes" must be a positive number`);
    if (!isText(lesson.summary)) errors.push(`${where}: needs a "summary"`);

    // Parts 1–5: sections
    SECTION_KEYS.forEach((key) => checkBlocks(lesson.sections?.[key], `${where} sections.${key}`));

    // Part 6: exercise
    const exercise = lesson.exercise ?? {};
    checkBlocks(exercise.scenario, `${where} exercise.scenario`);
    if (!isTextArray(exercise.tasks)) errors.push(`${where} exercise.tasks: needs at least one task`);
    checkBlocks(exercise.guidance, `${where} exercise.guidance`);

    // Part 7: checkpoint
    if (!Array.isArray(lesson.checkpoint) || lesson.checkpoint.length === 0) {
      errors.push(`${where}: needs at least one checkpoint question`);
    } else {
      const questionIds = new Set();
      lesson.checkpoint.forEach((q, i) => {
        const qWhere = `${where} checkpoint[${i}]`;
        if (!isText(q.id) || questionIds.has(q.id)) errors.push(`${qWhere}: needs a unique "id"`);
        questionIds.add(q.id);
        if (!isText(q.question)) errors.push(`${qWhere}: needs "question"`);
        if (!isTextArray(q.options) || q.options.length < 2) errors.push(`${qWhere}: needs at least 2 "options"`);
        if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= (q.options?.length ?? 0)) {
          errors.push(`${qWhere}: "correctIndex" must point to one of the options (0 to ${(q.options?.length ?? 1) - 1})`);
        }
        if (!isText(q.explanation)) errors.push(`${qWhere}: needs "explanation"`);
      });
    }

    // Part 8: references
    if (!Array.isArray(lesson.references) || lesson.references.length === 0) {
      errors.push(`${where}: needs at least one reference`);
    } else {
      lesson.references.forEach((ref, i) => {
        if (!isText(ref.title)) errors.push(`${where} references[${i}]: needs "title"`);
        if (!ref.url?.startsWith('https://')) errors.push(`${where} references[${i}]: "url" must start with https://`);
      });
    }
  }

  // Checks that a translation has the same structure as the English original.
  // This matters: progress is saved by question id and option position, so
  // the two languages must agree on ids, answers and order.
  function checkSameStructure(en, ms, where) {
    const mismatch = (part) => errors.push(`${where}: ${part} differs between en and ms`);

    if (en.estimatedMinutes !== ms.estimatedMinutes) mismatch('estimatedMinutes');
    if (en.status !== ms.status) warnings.push(`${where}: status is "${en.status}" in en but "${ms.status}" in ms`);

    const compareBlocks = (a = [], b = [], part) => {
      if (a.map(blockShape).join() !== b.map(blockShape).join()) mismatch(`${part} (block types or item counts)`);
    };
    SECTION_KEYS.forEach((key) => compareBlocks(en.sections?.[key], ms.sections?.[key], `sections.${key}`));
    compareBlocks(en.exercise?.scenario, ms.exercise?.scenario, 'exercise.scenario');
    compareBlocks(en.exercise?.guidance, ms.exercise?.guidance, 'exercise.guidance');
    if (en.exercise?.tasks?.length !== ms.exercise?.tasks?.length) mismatch('number of exercise tasks');

    const questionKey = (q) => `${q.id}:${q.correctIndex}:${q.options?.length}`;
    if ((en.checkpoint ?? []).map(questionKey).join() !== (ms.checkpoint ?? []).map(questionKey).join()) {
      mismatch('checkpoint (question ids, correct answers or number of options)');
    }

    const urls = (lesson) => (lesson.references ?? []).map((ref) => ref.url).join();
    if (urls(en) !== urls(ms)) mismatch('references (URLs or their order)');
  }

  // ── 1. Curriculum structure ──
  phases.forEach((phase) => {
    const phaseWhere = `Phase ${phase.number}`;
    checkUniqueId(phase.id, phaseWhere);
    checkTranslated(phase.title, `${phaseWhere} title`);
    checkTranslated(phase.summary, `${phaseWhere} summary`);

    phase.weeks.forEach((week) => {
      const where = `Week ${week.number}`;
      checkUniqueId(week.id, where);
      checkTranslated(week.title, `${where} title`);
      checkTranslated(week.summary, `${where} summary`);
      checkTranslated(week.objectives, `${where} objectives`, { list: true });
      checkTranslated(week.reflectionPrompts, `${where} reflectionPrompts`, { list: true });
      if (!Array.isArray(week.lessons) || week.lessons.length === 0) errors.push(`${where}: needs "lessons"`);

      week.lessons.forEach((lesson) => {
        checkUniqueId(lesson.id, `${where} lesson "${lesson.id}"`);
        checkTranslated(lesson.title, `${where} lesson "${lesson.id}" title`);
        curriculumLessonIds.add(lesson.id);
      });
    });
  });

  // ── 2. Each written lesson ──
  Object.entries(lessonContentById).forEach(([id, translations]) => {
    const where = `Lesson "${id}"`;

    if (!curriculumLessonIds.has(id)) {
      errors.push(`${where}: is registered but not listed in curriculum.js`);
    }
    if (!translations.en) {
      errors.push(`${where}: needs an English version (en.js)`);
      return;
    }

    checkLesson(translations.en, id, `${where} (en)`);

    if (!translations.ms) {
      warnings.push(`${where}: no Bahasa Melayu translation yet (ms.js). English will be shown`);
    } else {
      checkLesson(translations.ms, id, `${where} (ms)`);
      checkSameStructure(translations.en, translations.ms, where);
    }
  });

  return { errors, warnings };
}
