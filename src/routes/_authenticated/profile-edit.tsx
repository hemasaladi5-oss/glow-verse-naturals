import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  HeartPulse,
  Loader2,
  Save,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Confetti, Disclaimer } from "@/components/GlowUI";
import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { useProfile, useUpdateProfile, type Profile } from "@/lib/glow-db";
import {
  MEDICAL_CONDITIONS,
  MEDICAL_CONDITION_NOTICE,
  ONBOARDING_CONDITIONS,
} from "@/lib/health-personalization";

export const Route = createFileRoute("/_authenticated/profile-edit")({
  head: () => ({
    meta: [
      { title: "Edit My Glow Profile — Skin, Lifestyle & Health" },
      {
        name: "description",
        content:
          "Update your GlowVerse skin type, goals, water, sleep, stress and health context one question at a time so every remedy stays personalised.",
      },
      { property: "og:title", content: "Edit your GlowVerse profile" },
      {
        property: "og:description",
        content: "One question per screen — skin, lifestyle and health answers you can change anytime.",
      },
    ],
  }),
  component: ProfileEditPage,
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
const SENSITIVITIES = [
  "Vitamin deficiency",
  "Sensitive skin",
  "Food allergies",
  "Skincare allergies",
];

type Draft = Partial<Profile>;

const inputClass =
  "mt-3 w-full rounded-2xl border border-border bg-card/70 px-4 py-3 text-base outline-none focus:border-primary";

function BigChip({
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
      aria-pressed={active}
      className={`glow-lift rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-colors ${
        active
          ? "border-transparent gradient-primary text-primary-foreground"
          : "border-border bg-card/70 hover:bg-muted"
      }`}
    >
      <span className="flex items-center justify-between gap-3">
        {label}
        {active ? <Check className="size-4 shrink-0" /> : null}
      </span>
    </button>
  );
}

function ProfileEditPage() {
  const navigate = useNavigate();
  const { data: profile, isLoading } = useProfile();
  const update = useUpdateProfile();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({});
  const [celebrate, setCelebrate] = useState(0);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const value = useMemo(() => ({ ...(profile ?? {}), ...draft }) as Draft, [profile, draft]);

  function set<K extends keyof Profile>(key: K, next: Profile[K]) {
    setSaved(false);
    setSaveError(null);
    setDraft((prev) => ({ ...prev, [key]: next }));
  }

  function toggleIn(key: "skin_goals" | "health_conditions", item: string) {
    const list = (value[key] as string[] | undefined) ?? [];
    set(key, list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  }

  function numberField(
    key: "age" | "height_cm" | "weight_kg" | "water_intake_l" | "sleep_hours" | "screen_time_hours",
    opts: { min: number; max: number; step?: number; suffix: string },
  ) {
    const raw = value[key];
    return (
      <div>
        <input
          type="number"
          inputMode="decimal"
          min={opts.min}
          max={opts.max}
          step={opts.step ?? 1}
          value={raw === null || raw === undefined ? "" : String(raw)}
          onChange={(event) => {
            const text = event.target.value;
            set(key, text === "" ? null : Number(text));
          }}
          className={inputClass}
        />
        <p className="mt-2 text-xs text-muted-foreground">
          {opts.suffix} · between {opts.min} and {opts.max}
        </p>
      </div>
    );
  }

  function numberError(
    key: "age" | "height_cm" | "weight_kg" | "water_intake_l" | "sleep_hours" | "screen_time_hours",
    min: number,
    max: number,
  ) {
    const raw = value[key];
    if (raw === null || raw === undefined || raw === ("" as unknown)) return null;
    const num = Number(raw);
    if (!Number.isFinite(num)) return "Please enter a number.";
    if (num < min || num > max) return `Please enter a value between ${min} and ${max}.`;
    return null;
  }

  const steps: { question: string; hint?: string; body: React.ReactNode; error?: string | null }[] = [
    {
      question: "What should we call you?",
      hint: "Your name is only used to greet you inside GlowVerse.",
      body: (
        <input
          className={inputClass}
          maxLength={80}
          value={value.full_name ?? ""}
          onChange={(event) => set("full_name", event.target.value)}
          placeholder="Your name"
        />
      ),
      error:
        (value.full_name ?? "").trim().length > 0 && (value.full_name ?? "").trim().length < 2
          ? "Please enter at least 2 characters."
          : null,
    },
    {
      question: "How old are you?",
      hint: "Age helps us set your sleep and hydration targets.",
      body: numberField("age", { min: 13, max: 99, suffix: "years" }),
      error: numberError("age", 13, 99),
    },
    {
      question: "What's your height?",
      body: numberField("height_cm", { min: 100, max: 230, suffix: "centimetres" }),
      error: numberError("height_cm", 100, 230),
    },
    {
      question: "And your weight?",
      hint: "Used only for your BMI band and water target.",
      body: numberField("weight_kg", { min: 25, max: 250, step: 0.5, suffix: "kilograms" }),
      error: numberError("weight_kg", 25, 250),
    },
    {
      question: "Where are you glowing from?",
      hint: "City and country help with local ingredients and specialists.",
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            className={inputClass}
            maxLength={60}
            placeholder="City"
            value={value.city ?? ""}
            onChange={(event) => set("city", event.target.value)}
          />
          <input
            className={inputClass}
            maxLength={60}
            placeholder="Country"
            value={value.country ?? ""}
            onChange={(event) => set("country", event.target.value)}
          />
        </div>
      ),
    },
    {
      question: "What's your skin type?",
      body: (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SKIN_TYPES.map((item) => (
            <BigChip
              key={item}
              label={item}
              active={value.skin_type === item}
              onClick={() => set("skin_type", item)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "What are your main skin goals?",
      hint: "Pick as many as you like — remedies are ordered around these.",
      body: (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SKIN_GOALS.map((item) => (
            <BigChip
              key={item}
              label={item}
              active={(value.skin_goals ?? []).includes(item)}
              onClick={() => toggleIn("skin_goals", item)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "How much water do you drink a day?",
      body: numberField("water_intake_l", { min: 0, max: 8, step: 0.25, suffix: "litres" }),
      error: numberError("water_intake_l", 0, 8),
    },
    {
      question: "How many hours do you sleep?",
      body: numberField("sleep_hours", { min: 3, max: 14, step: 0.5, suffix: "hours a night" }),
      error: numberError("sleep_hours", 3, 14),
    },
    {
      question: "How stressed do you feel lately?",
      body: (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {STRESS.map((item) => (
            <BigChip
              key={item}
              label={item}
              active={value.stress_level === item}
              onClick={() => set("stress_level", item)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "How often do you move your body?",
      body: (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {EXERCISE.map((item) => (
            <BigChip
              key={item}
              label={item}
              active={value.exercise_frequency === item}
              onClick={() => set("exercise_frequency", item)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "How much screen time on a normal day?",
      body: numberField("screen_time_hours", { min: 0, max: 18, step: 0.5, suffix: "hours" }),
      error: numberError("screen_time_hours", 0, 18),
    },
    {
      question: "How much sun do you get daily?",
      body: (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SUN.map((item) => (
            <BigChip
              key={item}
              label={item}
              active={value.sun_exposure === item}
              onClick={() => set("sun_exposure", item)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "Do you have any health conditions that may affect your skin or overall wellness?",
      hint: "Optional and private. Choose “Prefer not to say” to skip.",
      body: (
        <div className="space-y-4">
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {[...ONBOARDING_CONDITIONS, "Prefer not to say"].map((item) => (
              <BigChip
                key={item}
                label={item}
                active={
                  item === "None"
                    ? (value.health_conditions ?? []).length === 0
                    : (value.health_conditions ?? []).includes(item)
                }
                onClick={() => {
                  if (item === "None" || item === "Prefer not to say") {
                    set("health_conditions", []);
                    return;
                  }
                  toggleIn("health_conditions", item);
                }}
              />
            ))}
          </div>
          {(value.health_conditions ?? []).some((item) => MEDICAL_CONDITIONS.includes(item)) ? (
            <p className="flex gap-2 rounded-2xl border border-border/70 bg-primary/10 p-4 text-sm">
              <HeartPulse className="mt-0.5 size-4 shrink-0 text-primary" />
              {MEDICAL_CONDITION_NOTICE}
            </p>
          ) : null}
        </div>
      ),
    },
    {
      question: "Anything we should design your remedies around?",
      hint: "Sensitivities help us soften or swap ingredients.",
      body: (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SENSITIVITIES.map((item) => (
            <BigChip
              key={item}
              label={item}
              active={(value.health_conditions ?? []).includes(item)}
              onClick={() => toggleIn("health_conditions", item)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "Any known allergies or medications?",
      hint: "Both optional — we use them only to avoid risky ingredients.",
      body: (
        <div className="space-y-3">
          <textarea
            rows={2}
            maxLength={400}
            placeholder="Allergies (food or skincare)"
            className={inputClass}
            value={value.allergies ?? ""}
            onChange={(event) => set("allergies", event.target.value)}
          />
          <textarea
            rows={2}
            maxLength={400}
            placeholder="Current medications"
            className={inputClass}
            value={value.medications ?? ""}
            onChange={(event) => set("medications", event.target.value)}
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={Boolean(value.pregnancy)}
              onChange={(event) => set("pregnancy", event.target.checked)}
              className="size-4 accent-primary"
            />
            I am pregnant or breastfeeding
          </label>
        </div>
      ),
    },
  ];

  const current = steps[step]!;
  const isLast = step === steps.length - 1;
  const blocked = Boolean(current.error);

  async function save() {
    setSaveError(null);
    const invalid = steps.find((item) => item.error);
    if (invalid) {
      setSaveError(`Please fix: ${invalid.question}`);
      return;
    }
    try {
      await update.mutateAsync({ ...draft, onboarded: true });
      setDraft({});
      setSaved(true);
      setCelebrate((count) => count + 1);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? `Couldn't save your changes: ${error.message}`
          : "Couldn't save your changes. Please try again.",
      );
    }
  }

  return (
    <GlowShell>
      <Confetti trigger={celebrate} />
      <SectionTitle
        eyebrow={`Question ${step + 1} of ${steps.length}`}
        title="Edit my glow profile"
        subtitle="One question at a time. Move back and forth freely — nothing saves until you tap Save changes."
      />

      <div className="mb-6 h-2 rounded-full bg-muted" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={steps.length}>
        <div
          className="h-2 rounded-full gradient-primary transition-all duration-500"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div key={step} className="glow-card animate-pop p-6">
        {isLoading ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" /> Loading your answers…
          </p>
        ) : (
          <>
            <h3 className="text-xl font-semibold sm:text-2xl">{current.question}</h3>
            {current.hint ? (
              <p className="mt-2 text-sm text-muted-foreground">{current.hint}</p>
            ) : null}
            {current.body}
            {current.error ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-destructive">
                <TriangleAlert className="size-4" /> {current.error}
              </p>
            ) : null}
          </>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setStep((c) => Math.max(0, c - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold disabled:opacity-40"
          >
            <ArrowLeft className="size-4" /> Back
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => void save()}
              disabled={update.isPending || blocked}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted disabled:opacity-60"
            >
              {update.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : saved ? (
                <Check className="size-4 text-primary" />
              ) : (
                <Save className="size-4" />
              )}
              {update.isPending ? "Saving…" : saved ? "Changes saved ✓" : "Save changes"}
            </button>

            {!isLast ? (
              <button
                onClick={() => setStep((c) => Math.min(steps.length - 1, c + 1))}
                disabled={blocked}
                className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)] disabled:opacity-60"
              >
                Next <ArrowRight className="size-4" />
              </button>
            ) : (
              <button
                onClick={async () => {
                  await save();
                  if (!saveError) void navigate({ to: "/profile" });
                }}
                disabled={update.isPending || blocked}
                className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)] disabled:opacity-60"
              >
                <Sparkles className="size-4" /> Save & see profile
              </button>
            )}
          </div>
        </div>

        {saveError ? (
          <p className="mt-4 flex items-center gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            <TriangleAlert className="size-4 shrink-0" /> {saveError}
          </p>
        ) : null}
        {saved && !saveError ? (
          <p className="mt-4 rounded-2xl border border-border/70 bg-primary/10 p-3 text-sm">
            Saved to your account — it will still be here after a refresh or a new sign-in. ✨
          </p>
        ) : null}
      </div>

      <Disclaimer />
    </GlowShell>
  );
}
