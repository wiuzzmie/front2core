// Tests for progressStats.js. Run with: npm test
// Each `it(...)` describes one behaviour; `expect(...)` checks the result.

import { describe, expect, it } from 'vitest';
import {
  getCheckpointScore,
  getCompletionStats,
  getCurrentLesson,
  getPhaseStats,
  toPercent,
} from './progressStats.js';

const lessons = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

describe('toPercent', () => {
  it('rounds to a whole number', () => {
    expect(toPercent(1, 3)).toBe(33);
  });
  it('returns 0 instead of dividing by zero', () => {
    expect(toPercent(0, 0)).toBe(0);
  });
});

describe('getCompletionStats', () => {
  it('counts only completed lessons from the given list', () => {
    const completed = { a: '2026-12-08', z: '2026-12-08' }; // z is not in the list
    expect(getCompletionStats(lessons, completed)).toEqual({ completed: 1, total: 3, percent: 33 });
  });
});

describe('getPhaseStats', () => {
  it('collects lessons from every week in each phase', () => {
    const phases = [
      { id: 'p1', weeks: [{ lessons: [{ id: 'a' }] }, { lessons: [{ id: 'b' }] }] },
      { id: 'p2', weeks: [{ lessons: [{ id: 'c' }] }] },
    ];
    const stats = getPhaseStats(phases, { a: 'x', b: 'x' });
    expect(stats.map((s) => s.percent)).toEqual([100, 0]);
  });
});

describe('getCurrentLesson', () => {
  it('returns the first lesson that is not complete', () => {
    expect(getCurrentLesson(lessons, { a: 'x' }).id).toBe('b');
  });
  it('skips over gaps: a later lesson done early does not move "current"', () => {
    expect(getCurrentLesson(lessons, { a: 'x', c: 'x' }).id).toBe('b');
  });
  it('returns null when every lesson is complete', () => {
    expect(getCurrentLesson(lessons, { a: 'x', b: 'x', c: 'x' })).toBeNull();
  });
});

describe('getCheckpointScore', () => {
  const questions = [
    { id: 'q1', correctIndex: 1 },
    { id: 'q2', correctIndex: 0 },
    { id: 'q3', correctIndex: 2 },
  ];
  it('counts answered and correct questions', () => {
    expect(getCheckpointScore(questions, { q1: 1, q2: 3 })).toEqual({ answered: 2, correct: 1, total: 3 });
  });
  it('treats missing answers as unanswered', () => {
    expect(getCheckpointScore(questions)).toEqual({ answered: 0, correct: 0, total: 3 });
  });
});
