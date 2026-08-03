/** Program unlock logic: a day unlocks only when every earlier day is complete. */

export const PROGRAM_SLOTS = ["water", "remedy"] as const;
export type ProgramSlot = (typeof PROGRAM_SLOTS)[number];

export function programTaskKey(programId: string, day: number, slot: ProgramSlot) {
  return `prog:${programId}:d${day}:${slot}`;
}

export function isDayComplete(programId: string, day: number, done: Set<string>) {
  return PROGRAM_SLOTS.every((slot) => done.has(programTaskKey(programId, day, slot)));
}

/** Highest day the user may open (1-based), capped at the program length. */
export function unlockedDay(programId: string, totalDays: number, done: Set<string>) {
  let day = 1;
  while (day < totalDays && isDayComplete(programId, day, done)) day += 1;
  return day;
}

export function completedDays(programId: string, totalDays: number, done: Set<string>) {
  let count = 0;
  for (let day = 1; day <= totalDays; day += 1) {
    if (isDayComplete(programId, day, done)) count += 1;
  }
  return count;
}