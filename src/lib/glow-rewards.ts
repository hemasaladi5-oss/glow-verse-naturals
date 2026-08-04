/** Pure daily-login reward logic: a 7-day rotating ladder of natural-glow gifts. */

export type DailyReward = {
  day: number;
  emoji: string;
  title: string;
  gift: string;
  points: number;
};

/** Day 1-7 ladder; day 7 is the big one, then it loops with the streak intact. */
export const rewardLadder: DailyReward[] = [
  { day: 1, emoji: "🌸", title: "Welcome petal", gift: "Rose water mist ritual unlocked", points: 10 },
  { day: 2, emoji: "💧", title: "Hydration drop", gift: "Cucumber detox water recipe", points: 15 },
  { day: 3, emoji: "🌿", title: "Herb of the day", gift: "Neem clarifying pack", points: 20 },
  { day: 4, emoji: "🍯", title: "Golden jar", gift: "Honey glow mask reminder", points: 25 },
  { day: 5, emoji: "🧘‍♀️", title: "Calm token", gift: "Face yoga flow of the week", points: 30 },
  { day: 6, emoji: "✨", title: "Saffron sparkle", gift: "Kesar milk radiance pack", points: 40 },
  { day: 7, emoji: "🏆", title: "Glow crown", gift: "Weekly badge boost + bonus points", points: 75 },
];

export function rewardForStreak(streak: number): DailyReward {
  const index = ((Math.max(1, streak) - 1) % rewardLadder.length);
  return rewardLadder[index]!;
}

/** Next streak value given the last claim date (yesterday continues, older resets). */
export function nextRewardStreak(
  lastDate: string | null | undefined,
  today: string,
  yesterday: string,
) {
  if (lastDate === today) return null; // already claimed
  return lastDate === yesterday ? "continue" : "reset";
}
