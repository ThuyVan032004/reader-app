import type { DayCell, StreakDayStatus } from '../types';

const MONTH = 10; // November (0-indexed)
const YEAR = 2025;
const TODAY = 18;
const READ = new Set([1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14, 15, 16, 17]);
const PROTECTED = new Set([9]);
const MISSED = new Set([12]);

function monthWeeks() {
  const first = new Date(YEAR, MONTH, 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(YEAR, MONTH, 1 - offset);
  return Array.from({ length: 6 }, (_, week) =>
    Array.from(
      { length: 7 },
      (_, day) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + week * 7 + day)
    )
  );
}

function dayStatus(date: Date) {
  if (date.getMonth() !== MONTH) return 'outside';
  const day = date.getDate();
  if (day === TODAY) return 'pending';
  if (READ.has(day)) return 'complete';
  if (PROTECTED.has(day)) return 'protected';
  if (MISSED.has(day)) return 'missed';
  return day < TODAY ? 'untracked' : 'future';
}

export function buildMockMonth() {
  const weeks = monthWeeks().map((week) =>
    week.map((date) => {
      const status = dayStatus(date);
      return {
        key: `${date.getMonth() + 1}-${date.getDate()}`,
        date,
        status: (status === 'outside' ? 'untracked' : status) as StreakDayStatus,
        isOutside: status === 'outside',
      } satisfies DayCell;
    })
  );

  const monthDays = weeks.flat().filter((day) => !day.isOutside);
  const readDays = monthDays.filter((day) => day.status === 'complete').length;
  const protectedDays = monthDays.filter((day) => day.status === 'protected').length;
  const missedDays = monthDays.filter((day) => day.status === 'missed').length;

  return {
    weeks,
    monthLabel: 'Nov 2025',
    readDays,
    protectedDays,
    missedDays,
  };
}
