import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, HeartPulse, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Confetti, Disclaimer } from "@/components/GlowUI";
import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { useProfile, useUpdateProfile, type Profile } from "@/lib/glow-db";
import {
  MEDICAL_CONDITIONS,
  MEDICAL_CONDITION_NOTICE,
  ONBOARDING_CONDITIONS,
} from "@/lib/health-personalization";
import { bmi, dailyWaterLitres, recommendedSleepHours } from "@/lib/wellness";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({
    meta: [
      { title: "Set Up Your Glow Profile — GlowVerse Onboarding" },
      {
        name: "description",
        content:
          "Tell GlowVerse about your skin, lifestyle and goals so every remedy, routine and reminder is personalised to you.",
      },
      { property: "og:title", content: "Build your GlowVerse profile" },
      {
        property: "og:description",
        content: "Skin type, goals and lifestyle answers that personalise your natural glow plan.",
      },
    ],
  }),
  component: Onboarding,
});

const SKIN_TYPES = ["Oily", "Dry", "Combination", "Sensitive", "Normal"];
const SKIN_GOALS = [
  "Clear Acne",
  "Remove Tan",
  "Reduce Pigmentation",
  "Glowing Skin",
  "Hydrated Skin",
  "Bright Skin",
  "Dark Circle Reduction",
  "Anti-Aging",
  "Even Skin Tone",
];
const STRESS = ["Low", "Moderate", "High", "Very high"];
const EXERCISE = ["Daily", "4-6 times a week", "2-3 times a week", "Once a week", "Rarely"];
const SUN = ["Barely any", "Under 1 hour", "1-3 hours", "More than 3 hours"];
const YES_NO = ["No", "Occasionally", "Yes"];
const SENSITIVITIES = [
  "Vitamin deficiency",
  "Sensitive skin",
  "Food allergies",
  "Skincare allergies",
];

type Draft = Partial<Profile>;

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? "border-transparent gradient-primary text-primary-foreground"
          : "border-border hover:bg-muted"
      }`}
    >
      {label}
    </button>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-2.5 text-sm outline-none focus:border-primary";

function Onboarding() {
  const navigate = useNavigate();
  const { data: profile } = useProfile();
  const update = useUpdateProfile();
  const [step, setStep] = useState(0);
  const [celebrate, setCelebrate] = useState(0);
  const [draft, setDraft] = useState<Draft>({
    time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    skin_goals: [],
    health_conditions: [],
  });

  const value = { ...profile, ...draft } as Draft;

  function set<K extends keyof Profile>(key: K, next: Profile[K]) {
    setDraft((prev) => ({ ...prev, [key]: next }));
  }

  function toggleIn(key: "skin_goals" | "health_conditions", item: string) {
    const list = (value[key] as string[] | undefined) ?? [];
    set(key, list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  }

  const steps = [
    {
      title: "Basic information",
      body: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <input
              className={inputClass}
              value={value.full_name ?? ""}
              onChange={(event) => set("full_name", event.target.value.slice(0, 80))}
            />
          </Field>
          <Field label="Age">
            <input
              type="number"
              min={13}
              max={99}
              className={inputClass}
              value={value.age ?? ""}
              onChange={(event) => set("age", Number(event.target.value) || null)}
            />
          </Field>
          <Field label="Gender">
            <select
              className={inputClass}
              value={value.gender ?? ""}
              onChange={(event) => set("gender", event.target.value)}
            >
              <option value="">Prefer not to say</option>
              <option>Female</option>
              <option>Male</option>
              <option>Non-binary</option>
            </select>
          </Field>
          <Field label="Height (cm)">
            <input
              type="number"
              min={100}
              max={230}
              className={inputClass}
              value={value.height_cm ?? ""}
              onChange={(event) => set("height_cm", Number(event.target.value) || null)}
            />
          </Field>
          <Field label="Weight (kg)">
            <input
              type="number"
              min={25}
              max={250}
              className={inputClass}
              value={value.weight_kg ?? ""}
              onChange={(event) => set("weight_kg", Number(event.target.value) || null)}
            />
          </Field>
          <Field label="Country">
            <input
              className={inputClass}
              value={value.country ?? ""}
              onChange={(event) => set("country", event.target.value.slice(0, 60))}
            />
          </Field>
          <Field label="City">
            <input
              className={inputClass}
              value={value.city ?? ""}
              onChange={(event) => set("city", event.target.value.slice(0, 60))}
            />
          </Field>
          <Field label="Time zone">
            <input
              className={inputClass}
              value={value.time_zone ?? ""}
              onChange={(event) => set("time_zone", event.target.value.slice(0, 60))}
            />
          </Field>
        </div>
      ),
    },
    {
      title: "Your skin",
      body: (
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground">Skin type</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKIN_TYPES.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  active={value.skin_type === item}
                  onClick={() => set("skin_type", item)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Skin goals (pick as many as you like)</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKIN_GOALS.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  active={(value.skin_goals ?? []).includes(item)}
                  onClick={() => toggleIn("skin_goals", item)}
                />
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Lifestyle",
      body: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Daily water intake (litres)">
            <input
              type="number"
              step="0.25"
              min={0}
              max={8}
              className={inputClass}
              value={value.water_intake_l ?? ""}
              onChange={(event) => set("water_intake_l", Number(event.target.value) || null)}
            />
          </Field>
          <Field label="Sleep hours">
            <input
              type="number"
              step="0.5"
              min={3}
              max={14}
              className={inputClass}
              value={value.sleep_hours ?? ""}
              onChange={(event) => set("sleep_hours", Number(event.target.value) || null)}
            />
          </Field>
          <Field label="Stress level">
            <select
              className={inputClass}
              value={value.stress_level ?? ""}
              onChange={(event) => set("stress_level", event.target.value)}
            >
              <option value="">Select</option>
              {STRESS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Exercise frequency">
            <select
              className={inputClass}
              value={value.exercise_frequency ?? ""}
              onChange={(event) => set("exercise_frequency", event.target.value)}
            >
              <option value="">Select</option>
              {EXERCISE.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Screen time (hours a day)">
            <input
              type="number"
              step="0.5"
              min={0}
              max={18}
              className={inputClass}
              value={value.screen_time_hours ?? ""}
              onChange={(event) => set("screen_time_hours", Number(event.target.value) || null)}
            />
          </Field>
          <Field label="Daily sun exposure">
            <select
              className={inputClass}
              value={value.sun_exposure ?? ""}
              onChange={(event) => set("sun_exposure", event.target.value)}
            >
              <option value="">Select</option>
              {SUN.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Smoking (optional)">
            <select
              className={inputClass}
              value={value.smoking ?? ""}
              onChange={(event) => set("smoking", event.target.value)}
            >
              <option value="">Prefer not to say</option>
              {YES_NO.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Alcohol (optional)">
            <select
              className={inputClass}
              value={value.alcohol ?? ""}
              onChange={(event) => set("alcohol", event.target.value)}
            >
              <option value="">Prefer not to say</option>
              {YES_NO.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
        </div>
      ),
    },
    {
      title: "Health context",
      body: (
        <div className="space-y-5">
          <p className="text-base font-medium">
            Do you have any of the following health conditions that may influence your skin?
          </p>
          <p className="flex gap-2 rounded-2xl bg-muted/60 p-4 text-sm text-muted-foreground">
            <HeartPulse className="mt-0.5 size-4 shrink-0 text-primary" />
            Optional and private. We use this only to soften or skip ingredients — it is never a
            diagnosis. Please consult a healthcare professional for medical advice.
          </p>
          <div className="flex flex-wrap gap-2">
            {ONBOARDING_CONDITIONS.map((item) => (
              <Chip
                key={item}
                label={item}
                active={(value.health_conditions ?? []).includes(item)}
                onClick={() => {
                  if (item === "None") {
                    set("health_conditions", []);
                    return;
                  }
                  toggleIn("health_conditions", item);
                }}
              />
            ))}
          </div>
          {(value.health_conditions ?? []).some((item) => MEDICAL_CONDITIONS.includes(item)) ? (
            <p className="rounded-2xl border border-border/70 bg-primary/10 p-4 text-sm">
              {MEDICAL_CONDITION_NOTICE}
            </p>
          ) : null}
          <div>
            <p className="text-sm text-muted-foreground">
              Any sensitivities we should design your remedies around?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SENSITIVITIES.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  active={(value.health_conditions ?? []).includes(item)}
                  onClick={() => toggleIn("health_conditions", item)}
                />
              ))}
            </div>
          </div>
          <Field label="Known allergies (food or skincare)">
            <textarea
              rows={2}
              maxLength={400}
              className={inputClass}
              value={value.allergies ?? ""}
              onChange={(event) => set("allergies", event.target.value)}
            />
          </Field>
          <Field label="Current medications (optional)">
            <textarea
              rows={2}
              maxLength={400}
              className={inputClass}
              value={value.medications ?? ""}
              onChange={(event) => set("medications", event.target.value)}
            />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={Boolean(value.pregnancy)}
              onChange={(event) => set("pregnancy", event.target.checked)}
              className="size-4 accent-primary"
            />
            I am pregnant or breastfeeding (optional)
          </label>
        </div>
      ),
    },
  ];

  const isLast = step === steps.length - 1;
  const bmiValue = bmi(value.height_cm, value.weight_kg);

  async function finish() {
    try {
      await update.mutateAsync({ ...draft, onboarded: true });
      setCelebrate((count) => count + 1);
      toast.success("Your glow profile is ready 🌸");
      window.setTimeout(() => void navigate({ to: "/profile" }), 900);
    } catch {
      toast.error("Could not save your profile. Please try again.");
    }
  }

  return (
    <GlowShell>
      <Confetti trigger={celebrate} />
      <SectionTitle
        eyebrow={`Step ${step + 1} of ${steps.length}`}
        title="Let's personalise your glow"
        subtitle="A minute now means every remedy, routine and reminder is made for your skin."
      />

      <div className="mb-6 h-2 rounded-full bg-muted">
        <div
          className="h-2 rounded-full gradient-primary transition-all duration-500"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div className="glow-card animate-pop p-6">
        <h3 className="mb-5 text-lg font-semibold">{steps[step]!.title}</h3>
        {steps[step]!.body}

        {step === 0 && bmiValue ? (
          <p className="mt-5 text-sm text-muted-foreground">
            BMI preview: <strong className="text-foreground">{bmiValue}</strong> · water target{" "}
            {dailyWaterLitres(value.weight_kg, value.exercise_frequency)} L · sleep target{" "}
            {recommendedSleepHours(value.age)} h
          </p>
        ) : null}

        <div className="mt-7 flex items-center justify-between gap-3">
          <button
            onClick={() => setStep((current) => Math.max(0, current - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold disabled:opacity-40"
          >
            <ArrowLeft className="size-4" /> Back
          </button>
          <button
            onClick={() => (isLast ? void finish() : setStep((current) => current + 1))}
            disabled={update.isPending}
            className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)] disabled:opacity-60"
          >
            {update.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : isLast ? (
              <Sparkles className="size-4" />
            ) : null}
            {isLast ? "Finish & see my profile" : "Continue"}
            {!isLast ? <ArrowRight className="size-4" /> : null}
          </button>
        </div>
      </div>

      <Disclaimer />
    </GlowShell>
  );
}