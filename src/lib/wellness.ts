/** Pure wellness math used by onboarding, profile and analytics. */

export type WellnessInput = {
  heightCm?: number | null | undefined;
  weightKg?: number | null | undefined;
  age?: number | null | undefined;
  sleepHours?: number | null | undefined;
  waterIntakeL?: number | null | undefined;
  stressLevel?: string | null | undefined;
  exerciseFrequency?: string | null | undefined;
  screenTimeHours?: number | null | undefined;
};

export function bmi(heightCm?: number | null | undefined, weightKg?: number | null | undefined) {
  if (!heightCm || !weightKg) return null;
  const m = heightCm / 100;
  return Math.round((weightKg / (m * m)) * 10) / 10;
}

export function bmiBand(value: number | null) {
  if (value == null) return { label: "—", tone: "text-muted-foreground" };
  if (value < 18.5) return { label: "Underweight", tone: "text-primary" };
  if (value < 25) return { label: "Healthy", tone: "text-primary" };
  if (value < 30) return { label: "Above range", tone: "text-primary" };
  return { label: "High", tone: "text-destructive" };
}

export function healthyWeightRange(heightCm?: number | null | undefined) {
  if (!heightCm) return null;
  const m = heightCm / 100;
  return {
    min: Math.round(18.5 * m * m * 10) / 10,
    max: Math.round(24.9 * m * m * 10) / 10,
  };
}

/** ~35 ml per kg, nudged up for heavy exercise, capped for safety. */
export function dailyWaterLitres(
  weightKg?: number | null | undefined,
  exerciseFrequency?: string | null | undefined,
) {
  if (!weightKg) return 2.5;
  let litres = (weightKg * 35) / 1000;
  if (exerciseFrequency === "Daily") litres += 0.5;
  if (exerciseFrequency === "4-6 times a week") litres += 0.3;
  return Math.min(Math.max(Math.round(litres * 10) / 10, 1.8), 4);
}

export function recommendedSleepHours(age?: number | null | undefined) {
  if (!age) return 8;
  if (age <= 17) return 9;
  if (age <= 25) return 8.5;
  return 8;
}

export function glassesForLitres(litres: number) {
  return Math.round(litres / 0.25);
}

const STRESS_SCORE: Record<string, number> = { Low: 100, Moderate: 70, High: 45, "Very high": 25 };
const EXERCISE_SCORE: Record<string, number> = {
  Daily: 100,
  "4-6 times a week": 90,
  "2-3 times a week": 75,
  "Once a week": 55,
  Rarely: 35,
};

/** 0-100 wellness score from lifestyle answers — wellness signal, not a medical measure. */
export function wellnessScore(input: WellnessInput) {
  const parts: number[] = [];

  const value = bmi(input.heightCm, input.weightKg);
  if (value != null) {
    const distance = Math.abs(value - 21.7);
    parts.push(Math.max(30, 100 - distance * 7));
  }
  if (input.sleepHours != null) {
    parts.push(Math.max(30, 100 - Math.abs(input.sleepHours - 8) * 14));
  }
  if (input.waterIntakeL != null) {
    parts.push(Math.min(100, (input.waterIntakeL / 2.5) * 100));
  }
  if (input.stressLevel) parts.push(STRESS_SCORE[input.stressLevel] ?? 60);
  if (input.exerciseFrequency) parts.push(EXERCISE_SCORE[input.exerciseFrequency] ?? 60);
  if (input.screenTimeHours != null) {
    parts.push(Math.max(30, 100 - Math.max(0, input.screenTimeHours - 4) * 8));
  }

  if (parts.length === 0) return null;
  return Math.round(parts.reduce((total, part) => total + part, 0) / parts.length);
}

export function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}