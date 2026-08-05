import { Link, createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Flame, Play, Sparkles } from "lucide-react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer, ProgressRing } from "@/components/GlowUI";
import { FaceYogaMedia } from "@/components/FaceYogaMedia";
import { usePrefixedCompletions, useSession } from "@/lib/glow-db";
import {
  durationLabel,
  exerciseSeconds,
  faceYogaWorkout,
  taskKeyFor,
} from "@/lib/face-yoga-workout";
import { todayKey } from "@/lib/wellness";

export const Route = createFileRoute("/face-yoga/")({
  head: () => ({
    meta: [
      { title: "Face Yoga Workouts — Jawline, Eye & Lymph Sessions | GlowVerse" },
      {
        name: "description",
        content:
          "Premium guided face yoga workouts with animated demos, countdown timers, voice guidance and glow point rewards — jawline lift, double chin, puffy eyes and more.",
      },
      { property: "og:title", content: "GlowVerse Face Yoga Workouts" },
      {
        property: "og:description",
        content: "Animated, timed face yoga sessions that flow automatically from one to the next.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaceYogaIndex,
});

function FaceYogaIndex() {
  const session = useSession();
  const today = todayKey();
  const completions = usePrefixedCompletions(`fy:${today}:`);
  const done = new Set((completions.data ?? []).map((row) => row.task_key));
  const doneCount = faceYogaWorkout.filter((item) => done.has(taskKeyFor(item.id, today))).length;
  const totalSeconds = faceYogaWorkout.reduce((sum, item) => sum + exerciseSeconds(item), 0);

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Face yoga studio"
        title="Guided face yoga workouts"
        subtitle="Pick an exercise or press play and flow through the whole routine — animated demos, countdown timers, voice cues and glow points, one screen at a time."
      />

      <div className="glow-card mb-6 flex flex-wrap items-center justify-between gap-5 p-5">
        <div>
          <p className="text-sm text-muted-foreground">Completed today</p>
          <p className="font-display text-2xl">
            {doneCount} / {faceYogaWorkout.length} workouts
          </p>
          <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="size-3.5 text-primary" /> Full studio ≈ {durationLabel(totalSeconds)}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <ProgressRing
            value={(doneCount / faceYogaWorkout.length) * 100}
            size={92}
            caption="today"
          />
          <Link
            to="/face-yoga/$exerciseId"
            params={{ exerciseId: faceYogaWorkout[0]!.id }}
            className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
          >
            <Play className="size-4" /> Start full session
          </Link>
        </div>
      </div>

      {session === null ? (
        <p className="glow-card mb-6 p-5 text-sm text-muted-foreground">
          Sign in to save completed workouts, glow points and your face yoga streak. Every session
          still works without an account.
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {faceYogaWorkout.map((exercise) => {
          const complete = done.has(taskKeyFor(exercise.id, today));
          return (
            <Link
              key={exercise.id}
              to="/face-yoga/$exerciseId"
              params={{ exerciseId: exercise.id }}
              className="glow-card glow-lift group flex flex-col p-5"
            >
              <div className={`rounded-[2rem] bg-gradient-to-br p-2 ${exercise.tint}`}>
                <FaceYogaMedia
                  media={exercise.media}
                  region={exercise.region}
                  emoji={exercise.emoji}
                  active={false}
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="font-display text-lg leading-tight">{exercise.title}</h3>
                {complete ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
                    <Check className="size-3" /> Done
                  </span>
                ) : null}
              </div>

              <p className="mt-1 text-xs text-muted-foreground">{exercise.muscles}</p>
              <p className="mt-2 text-sm text-muted-foreground">{exercise.benefits[0]}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="rounded-full bg-muted px-2.5 py-1">
                  {durationLabel(exerciseSeconds(exercise))}
                </span>
                <span className="rounded-full bg-muted px-2.5 py-1">{exercise.difficulty}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
                  <Sparkles className="size-3 text-primary" /> {exercise.points} pts
                </span>
              </div>

              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <Flame className="size-4" /> Start workout →
              </span>
            </Link>
          );
        })}
      </div>

      <Disclaimer>
        Face yoga is gentle wellness movement. Use clean, lightly oiled hands, never drag the skin,
        and stop if anything hurts. This is not medical advice.
      </Disclaimer>
    </GlowShell>
  );
}
