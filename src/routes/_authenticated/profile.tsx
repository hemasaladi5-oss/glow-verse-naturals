import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Award, Droplets, Flame, HeartPulse, Moon, Pencil, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer, ProgressRing, StatTile } from "@/components/GlowUI";
import { badgeFor, badges } from "@/lib/glow-extra";
import { focusFor, pregnancyNote } from "@/lib/health-personalization";
import { useFavorites, useProfile, useScans, useStreaks, useUpdateProfile } from "@/lib/glow-db";
import {
  bmi,
  bmiBand,
  dailyWaterLitres,
  healthyWeightRange,
  recommendedSleepHours,
  wellnessScore,
} from "@/lib/wellness";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "My Glow Profile — BMI, Skin Score & Saved Remedies" },
      {
        name: "description",
        content:
          "Your GlowVerse profile: BMI and wellness score, skin type and goals, streaks, badges and every saved natural remedy.",
      },
      { property: "og:title", content: "My GlowVerse profile" },
      {
        property: "og:description",
        content: "Wellness score, skin health score, streaks, badges and saved remedies.",
      },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { data: profile } = useProfile();
  const { data: scans } = useScans(10);
  const { data: streaks } = useStreaks();
  const { data: favorites } = useFavorites();
  const update = useUpdateProfile();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<{ full_name?: string; city?: string; country?: string }>({});

  const bmiValue = bmi(profile?.height_cm, profile?.weight_kg);
  const band = bmiBand(bmiValue);
  const range = healthyWeightRange(profile?.height_cm);
  const waterTarget = dailyWaterLitres(profile?.weight_kg, profile?.exercise_frequency);
  const sleepTarget = recommendedSleepHours(profile?.age);
  const wellness = wellnessScore({
    heightCm: profile?.height_cm,
    weightKg: profile?.weight_kg,
    age: profile?.age,
    sleepHours: profile?.sleep_hours,
    waterIntakeL: profile?.water_intake_l,
    stressLevel: profile?.stress_level,
    exerciseFrequency: profile?.exercise_frequency,
    screenTimeHours: profile?.screen_time_hours,
  });
  const skinScore = scans?.[0]?.health_score ?? null;
  const points = profile?.glow_points ?? 0;
  const badge = badgeFor(points);
  const skincareStreak = streaks?.find((item) => item.kind === "skincare")?.current_count ?? 0;
  const focus = focusFor(profile?.health_conditions);
  const pregnancy = pregnancyNote(profile?.pregnancy);

  async function save() {
    try {
      await update.mutateAsync(draft);
      setEditing(false);
      toast.success("Profile updated ✨");
    } catch {
      toast.error("Could not save your changes.");
    }
  }

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="My profile"
        title={profile?.full_name ? `Hey ${profile.full_name.split(" ")[0]} 🌸` : "My glow profile"}
        subtitle="Your wellness numbers, skin goals, streaks and everything you've saved."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glow-card p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-full gradient-primary text-2xl text-primary-foreground">
                {(profile?.full_name ?? "G").charAt(0).toUpperCase()}
              </span>
              <div>
                {editing ? (
                  <div className="grid gap-2 sm:grid-cols-3">
                    {(["full_name", "city", "country"] as const).map((key) => (
                      <input
                        key={key}
                        placeholder={key.replace("_", " ")}
                        defaultValue={profile?.[key] ?? ""}
                        onChange={(event) =>
                          setDraft((prev) => ({ ...prev, [key]: event.target.value.slice(0, 80) }))
                        }
                        className="rounded-xl border border-border bg-card/70 px-3 py-2 text-sm outline-none focus:border-primary"
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    <p className="text-lg font-semibold">{profile?.full_name ?? "Glow bestie"}</p>
                    <p className="text-sm text-muted-foreground">
                      {[profile?.city, profile?.country].filter(Boolean).join(", ") || "—"} ·{" "}
                      {profile?.skin_type ?? "Skin type not set"}
                    </p>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={() => (editing ? void save() : setEditing(true))}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
            >
              {editing ? <Save className="size-4" /> : <Pencil className="size-4" />}
              {editing ? "Save" : "Edit"}
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <StatTile
              label="BMI"
              value={bmiValue ?? "—"}
              hint={
                range ? `${band.label} · healthy ${range.min}–${range.max} kg` : "Add height & weight"
              }
            />
            <StatTile
              label="Wellness score"
              value={wellness ?? "—"}
              hint="From your lifestyle answers"
            />
            <StatTile
              label="Skin health score"
              value={skinScore ?? "—"}
              hint={scans?.length ? "Latest AI face scan" : "Run your first scan"}
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(profile?.skin_goals ?? []).map((goal) => (
              <span key={goal} className="rounded-full bg-primary/15 px-3 py-1 text-xs text-primary">
                {goal}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glow-card grid place-items-center p-6">
            <ProgressRing
              value={wellness ?? 0}
              label={`${wellness ?? "—"}`}
              caption="Wellness score"
            />
          </div>
          <div className="glow-card p-5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Award className="size-4 text-primary" /> {points} glow points
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {badge ? `${badge.emoji} ${badge.tier} — ${badge.note}` : "Earn 100 points for Bronze"}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {badges.map((item) => (
                <span
                  key={item.tier}
                  className={`rounded-full px-3 py-1 text-xs ${
                    points >= item.points ? "gradient-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  {item.emoji} {item.tier}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatTile label="Skincare streak" value={`${skincareStreak} days`} hint="Keep it going 🔥" />
        <StatTile label="Water target" value={`${waterTarget} L`} hint="Personal daily goal" />
        <StatTile label="Sleep target" value={`${sleepTarget} h`} hint="Repair window" />
      </div>

      {focus.length > 0 || pregnancy ? (
        <section className="mt-6">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <HeartPulse className="size-4 text-primary" /> Personalised for your health context
          </p>
          {pregnancy ? (
            <p className="mt-3 rounded-2xl border border-border/70 bg-muted/60 p-4 text-sm text-muted-foreground">
              {pregnancy}
            </p>
          ) : null}
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            {focus.map((item) => (
              <article key={item.condition} className="glow-card glow-lift p-5">
                <p className="font-display text-lg">
                  {item.emoji} {item.condition}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{item.why}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3 text-xs">
                  <div>
                    <p className="font-semibold">Gentle herbs</p>
                    <p className="mt-1 text-muted-foreground">{item.herbs.join(", ")}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Eat more</p>
                    <p className="mt-1 text-muted-foreground">{item.foods.join(", ")}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Go easy on</p>
                    <p className="mt-1 text-muted-foreground">{item.avoid.join(", ")}</p>
                  </div>
                </div>
                <Link
                  to="/doctors"
                  className="mt-3 inline-block text-xs text-primary hover:underline"
                >
                  Find a {item.specialist.toLowerCase()} near you →
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="glow-card p-5">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Flame className="size-4 text-primary" /> Streaks
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {(streaks ?? []).map((item) => (
              <li key={item.kind} className="flex justify-between rounded-xl bg-muted/60 px-3 py-2">
                <span className="capitalize">{item.kind}</span>
                <span className="text-muted-foreground">
                  {item.current_count} now · best {item.longest_count}
                </span>
              </li>
            ))}
            {!streaks?.length ? (
              <li className="text-muted-foreground">No check-ins yet — start today.</li>
            ) : null}
          </ul>
        </div>

        <div className="glow-card p-5">
          <p className="text-sm font-semibold">Saved by you</p>
          <ul className="mt-3 space-y-2 text-sm">
            {(favorites ?? []).map((item) => (
              <li key={item.id} className="flex justify-between rounded-xl bg-muted/60 px-3 py-2">
                <span>{item.label ?? item.item_id}</span>
                <span className="text-xs text-muted-foreground capitalize">{item.kind}</span>
              </li>
            ))}
            {!favorites?.length ? (
              <li className="text-muted-foreground">
                Save remedies, plans, face yoga and ingredients to see them here.
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="glow-card p-5">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Droplets className="size-4 text-primary" /> Water habit
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            You reported {profile?.water_intake_l ?? "—"} L a day; your target is {waterTarget} L.
          </p>
        </div>
        <div className="glow-card p-5">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Moon className="size-4 text-primary" /> Sleep habit
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            You reported {profile?.sleep_hours ?? "—"} h a night; aim for {sleepTarget} h.
          </p>
        </div>
      </div>

      <Disclaimer />
    </GlowShell>
  );
}