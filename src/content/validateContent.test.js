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
    broken.en.checkpoint[0].correctIndex = 99;

    const { errors } = validateContent(phases, { [broken.en.id]: broken });
    expect(errors.some((message) => message.includes('correctIndex'))).toBe(true);
  });

  it('reports a translation whose correct answer differs from English', () => {
    const broken = structuredClone(firstLesson);
    broken.ms.checkpoint[0].correctIndex = 0;

    const { errors } = validateContent(phases, { [broken.en.id]: broken });
    expect(errors.some((message) => message.includes('checkpoint') && message.includes('differs'))).toBe(true);
  });

  it('reports a translation with a missing paragraph', () => {
    const broken = structuredClone(firstLesson);
    broken.ms.sections.whatIsIt.pop();

    const { errors } = validateContent(phases, { [broken.en.id]: broken });
    expect(errors.some((message) => message.includes('sections.whatIsIt') && message.includes('differs'))).toBe(true);
  });

  it('only warns (does not fail) when a lesson has no translation yet', () => {
    const englishOnly = { en: structuredClone(firstLesson.en) };

    const { errors, warnings } = validateContent(phases, { [englishOnly.en.id]: englishOnly });
    expect(errors).toEqual([]);
    expect(warnings.some((message) => message.includes('no Bahasa Melayu translation'))).toBe(true);
  });
});
