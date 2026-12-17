export interface Streaks {
  current: number;
  longest: number;
  activeDays: number;
  /** Last active local day as YYYY-MM-DD, or null. */
  lastActiveDay: string | null;
}

const DAY_MS = 86_400_000;
const DHAKA_OFFSET_MIN = 6 * 60;

/** Local day number (days since epoch) for a moment, in the given UTC offset. */
const dayNumber = (d: Date, offsetMin: number) =>
  Math.floor((d.getTime() + offsetMin * 60_000) / DAY_MS);

const dayLabel = (n: number) => new Date(n * DAY_MS).toISOString().slice(0, 10);

/**
 * Daily-activity streaks from completion timestamps. Days are local (Dhaka by default).
 * `current` stays alive if the last active day is today or yesterday.
 */
export function computeStreaks(
  dates: Date[],
  now: Date,
  offsetMin = DHAKA_OFFSET_MIN,
): Streaks {
  const days = [...new Set(dates.map((d) => dayNumber(d, offsetMin)))].sort(
    (a, b) => a - b,
  );
  if (!days.length) {
    return { current: 0, longest: 0, activeDays: 0, lastActiveDay: null };
  }

  let longest = 1;
  let run = 1;
  for (let i = 1; i < days.length; i++) {
    run = days[i] === days[i - 1] + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }

  const last = days[days.length - 1];
  const alive = last >= dayNumber(now, offsetMin) - 1;
  return {
    current: alive ? run : 0,
    longest,
    activeDays: days.length,
    lastActiveDay: dayLabel(last),
  };
}
