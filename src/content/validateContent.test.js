// Tests that the REAL course content passes validation, and that the
// validator really catches mistakes.

import { describe, expect, it } from 'vitest';
import { phases } from './curriculum.js';
import { lessonContentById } from './lessons/index.js';
import { validateContent } from './validateContent.js';

const [firstLesson] = Object.values(lessonContentById);

describe('course content', () => {
  it('has no validation errors', () => {
    const { errors } = validateContent(phases, lessonContentById);
    expect(errors).toEqual([]);
  });
});

describe('validateContent', () => {
  it('reports a checkpoint answer that points to a missing option', () => {
    const broken = structuredClone(firstLesson);
    broken.checkpoint[0].correctIndex = 99;

    const { errors } = validateContent(phases, { [broken.id]: broken });
    expect(errors.some((message) => message.includes('correctIndex'))).toBe(true);
  });

  it('reports a section with no blocks', () => {
    const broken = structuredClone(firstLesson);
    broken.sections.whatIsIt = [];

    const { errors } = validateContent(phases, { [broken.id]: broken });
    expect(errors.some((message) => message.includes('sections.whatIsIt'))).toBe(true);
  });

  it('reports a lesson that is not in the curriculum', () => {
    const stray = { ...structuredClone(firstLesson), id: 'not-in-curriculum' };

    const { errors } = validateContent(phases, { [stray.id]: stray });
    expect(errors.some((message) => message.includes('not listed in curriculum.js'))).toBe(true);
  });
});
