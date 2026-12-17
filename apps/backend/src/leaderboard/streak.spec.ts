/// <reference types="jest" />
import { computeStreaks } from './streak';

// Days are counted in Dhaka time (UTC+6) by default, so 20:00Z already belongs to the next local day.
const d = (iso: string) => new Date(iso);
const NOW = d('2026-12-03T10:00:00Z'); // 3 Dec, 16:00 Dhaka

describe('computeStreaks', () => {
  it('no activity → zeros', () => {
    expect(computeStreaks([], NOW)).toEqual({
      current: 0,
      longest: 0,
      activeDays: 0,
      lastActiveDay: null,
    });
  });

  it('several completions on one day count as one active day', () => {
    const r = computeStreaks(
      [d('2026-12-03T01:00:00Z'), d('2026-12-03T09:00:00Z')],
      NOW,
    );
    expect(r).toMatchObject({ current: 1, longest: 1, activeDays: 1 });
  });

  it('consecutive days ending today form the current streak', () => {
    const r = computeStreaks(
      [
        d('2026-12-01T05:00:00Z'),
        d('2026-12-02T05:00:00Z'),
        d('2026-12-03T05:00:00Z'),
      ],
      NOW,
    );
    expect(r).toMatchObject({
      current: 3,
      longest: 3,
      lastActiveDay: '2026-12-03',
    });
  });

  it('streak survives if the last activity was yesterday (today not over yet)', () => {
    const r = computeStreaks(
      [d('2026-12-01T05:00:00Z'), d('2026-12-02T05:00:00Z')],
      NOW,
    );
    expect(r.current).toBe(2);
  });

  it('streak is broken (current 0) if the last activity was 2+ days ago, longest is kept', () => {
    const r = computeStreaks(
      [
        d('2026-11-26T05:00:00Z'),
        d('2026-11-27T05:00:00Z'),
        d('2026-11-28T05:00:00Z'),
        d('2026-12-01T05:00:00Z'),
      ],
      NOW,
    );
    expect(r).toMatchObject({ current: 0, longest: 3, activeDays: 4 });
  });

  it('a gap splits streaks; longest picks the best run', () => {
    const r = computeStreaks(
      [
        d('2026-11-10T05:00:00Z'),
        d('2026-11-11T05:00:00Z'),
        d('2026-12-02T05:00:00Z'),
        d('2026-12-03T05:00:00Z'),
      ],
      NOW,
    );
    expect(r).toMatchObject({ current: 2, longest: 2 });
  });

  it('uses Dhaka days: 20:00Z on the 2nd is already the 3rd locally', () => {
    const r = computeStreaks([d('2026-12-02T20:00:00Z')], NOW);
    expect(r.lastActiveDay).toBe('2026-12-03');
  });

  it('honours a custom UTC offset', () => {
    const r = computeStreaks([d('2026-12-02T20:00:00Z')], NOW, 0);
    expect(r.lastActiveDay).toBe('2026-12-02');
  });
});
