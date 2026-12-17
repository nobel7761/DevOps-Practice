/// <reference types="jest" />
// Content guard for the Python Bootcamp quiz banks (same rules as the Hermes
// banks, but a smaller bank of at least 10 questions per lesson).
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { findLengthTellViolations } from '../quiz/no-length-tell';

const DATA_DIR = join(__dirname, 'data');
const LESSON_DIR = join(
  __dirname,
  '../../../frontend/src/lib/data/python-bootcamp/lessons',
);

const lessonIds = existsSync(LESSON_DIR)
  ? readdirSync(LESSON_DIR)
      .filter((f) => f.endsWith('.json'))
      .map((f) => f.replace(/\.json$/, ''))
  : [];

describe('Python Bootcamp quiz banks', () => {
  it.each(lessonIds)('%s has a good bank', (id) => {
    const file = join(DATA_DIR, `${id}.json`);
    expect(existsSync(file)).toBe(true);
    const bank = JSON.parse(readFileSync(file, 'utf-8'));
    const qs: any[] = bank.questions;

    expect(bank.contentId).toBe(id);
    expect(qs.length).toBeGreaterThanOrEqual(10);
    expect(new Set(qs.map((q) => q.id)).size).toBe(qs.length);
    for (const q of qs) {
      expect(['easy', 'medium', 'hard']).toContain(q.difficulty);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.trim()).not.toBe('');
      const wrong = [0, 1, 2, 3].filter((i) => i !== q.correctIndex);
      expect(Object.keys(q.whyWrong).sort()).toEqual(wrong.map(String));
    }
    const adapted = qs.map((q) => ({ ...q, answerIndex: q.correctIndex }));
    expect(findLengthTellViolations(adapted)).toEqual([]);
    const counts = [0, 0, 0, 0];
    qs.forEach((q) => counts[q.correctIndex]++);
    counts.forEach((c) => expect(c / qs.length).toBeLessThanOrEqual(0.4));
  });
});
