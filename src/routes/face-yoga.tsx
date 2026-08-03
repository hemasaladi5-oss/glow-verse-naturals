import { createFileRoute } from "@tanstack/react-router";
import { Check, Pause, Play, RotateCcw, Timer } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Confetti, Disclaimer, ProgressRing } from "@/components/GlowUI";
import { ChallengeCheck, GlowPopup } from "@/components/GlowMotion";
import { useMarkTask, usePrefixedCompletions, useSession } from "@/lib/glow-db";
import { faceYogaLibrary } from "@/lib/glow-extra";
import { todayKey } from "@/lib/wellness";

export const Route = createFileRoute("/face-yoga")({
  head: () => ({
    meta: [
      { title: "Face Yoga Center — Guided Jawline, Eye & Glow Exercises | GlowVerse" },
      {
        name: "description",
        content:
          "Animated, step-by-step face yoga with a built-in timer, repeat counter and completion tracking: jawline lift, puffy eyes, forehead relaxation and more.",
      },
      { property: "og:title", content: "GlowVerse Face Yoga Center" },
      {
        property: "og:description",
        content: "Guided face yoga sessions with timer, rep counter and daily completion tracking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaceYogaPage,
});

const AREAS: Record<string, string> = {
  "fy-glow-flow": "Whole face",
  "fy-jawline": "Jaw & lower face",
  "fy-puffy-eyes": "Under-eyes",
  "fy-forehead": "Forehead & brows",
  "fy-neck": "Neck & décolleté",
  "fy-smile-lines": "Cheeks & mid-face",
};

function StepAnimation({ emoji, active }: { emoji: string; active: boolean }) {
  return (
    <div className="relative mx-auto grid size-28 place-items-center rounded-full gradient-glow">
      <span
        aria-hidden
        className={`absolute inset-0 rounded-full border-2 border-primary/40 ${active ? "animate-ping" : ""}`}
      />
      <span className={`text-4xl ${active ? "animate-float" : ""}`}>{emoji}</span>
    </div>
  );
}

function ExerciseCard({
  exercise,
  done,
  onComplete,
}: {
  exercise: (typeof faceYogaLibrary)[number];
  done: boolean;
  onComplete: () => void;
}) {
  const totalSeconds = useMemo(() => {
    const minutes = Number.parseInt(exercise.duration, 10);
    return Number.isFinite(minutes) ? minutes * 60 : 240;
  }, [exercise.duration]);

  const [left, setLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [reps, setReps] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [running]);

  const progress = ((totalSeconds - left) / totalSeconds) * 100;
  const minutes = String(Math.floor(left / 60)).padStart(2, "0");
  const seconds = String(left % 60).padStart(2, "0");

  return (
    <article className="glow-card glow-lift p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl">{exercise.title}</h3>
          <p className="text-xs text-muted-foreground">
            {AREAS[exercise.id] ?? "Full face"} · {exercise.difficulty} · {exercise.duration}
          </p>
        </div>
        {done ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600">
            <Check className="size-3" /> Done today
          </span>
        ) : null}
      </div>

      <p className="mt-2 text-sm text-muted-foreground">{exercise.benefits}</p>

      <div className="mt-5 grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
        <div className="space-y-3">
          <StepAnimation emoji={exercise.emoji} active={running} />
          <ProgressRing value={progress} size={104} label={`${minutes}:${seconds}`} caption="timer" />
        </div>

        <div>
          <ol className="space-y-2 text-sm">
            {exercise.steps.map((text, index) => (
              <li
                key={text}
                className={`flex gap-3 rounded-2xl p-3 transition-colors duration-300 ${
                  index === step ? "bg-primary/10" : "bg-muted/40"
                }`}
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-secondary/25 text-xs font-semibold">
                  {index + 1}
                </span>
                <span className={index === step ? "" : "text-muted-foreground"}>{text}</span>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <button
              onClick={() => setRunning((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full gradient-primary px-4 py-2 font-semibold text-primary-foreground"
            >
              {running ? <Pause className="size-4" /> : <Play className="size-4" />}
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setLeft(totalSeconds);
                setStep(0);
                setReps(0);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
            >
              <RotateCcw className="size-4" /> Reset
            </button>
            <button
              onClick={() => setStep((value) => (value + 1) % exercise.steps.length)}
              className="rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
            >
              Next step
            </button>
            <button
              onClick={() => setReps((value) => value + 1)}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
            >
              <Timer className="size-4" /> Reps: {reps}
            </button>
          </div>

          <div className="mt-4">
            <ChallengeCheck
              checked={done}
              onToggle={onComplete}
              title={done ? "Completed today" : "Mark this exercise complete"}
              detail="Earns 5 glow points and keeps your face yoga streak alive."
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function FaceYogaPage() {
  const session = useSession();
  const today = todayKey();
  const completions = usePrefixedCompletions(`fy:${today}:`);
  const markTask = useMarkTask();
  const [burst, setBurst] = useState(0);
  const [popup, setPopup] = useState<string | null>(null);

  const done = new Set((completions.data ?? []).map((row) => row.task_key));
  const doneCount = faceYogaLibrary.filter((item) => done.has(`fy:${today}:${item.id}`)).length;

  function toggle(id: string) {
    const key = `fy:${today}:${id}`;
    const isDone = done.has(key);
    markTask.mutate(
      { taskKey: key, on: !isDone, points: isDone ? 0 : 5 },
      {
        onSuccess: () => {
          if (!isDone) {
            setBurst((value) => value + 1);
            setPopup("🧘‍♀️ Face yoga logged — circulation boosted!");
          }
        },
      },
    );
  }

  return (
    <GlowShell>
      <Confetti trigger={burst} />
      <GlowPopup
        open={Boolean(popup)}
        emoji="✨"
        title={popup ?? ""}
        message="Nature is working on your glow."
        onClose={() => setPopup(null)}
      />

      <SectionTitle
        eyebrow="Face yoga center"
        title="Guided face yoga with timer and rep counter"
        subtitle="Animated step guidance for jawline, eyes, forehead, smile lines, neck and full-face relaxation."
      />

      <div className="glow-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm text-muted-foreground">Completed today</p>
          <p className="font-display text-2xl">
            {doneCount} / {faceYogaLibrary.length} exercises
          </p>
        </div>
        <ProgressRing
          value={(doneCount / faceYogaLibrary.length) * 100}
          size={92}
          caption="today"
        />
      </div>

      {session === null ? (
        <p className="glow-card mb-6 p-5 text-sm text-muted-foreground">
          Sign in to save your completed exercises, points and streaks. You can still follow every
          session below.
        </p>
      ) : null}

      <div className="space-y-5">
        {faceYogaLibrary.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            done={done.has(`fy:${today}:${exercise.id}`)}
            onComplete={() => toggle(exercise.id)}
          />
        ))}
      </div>

      <Disclaimer>
        Face yoga is gentle wellness movement. Use clean, oiled hands, never drag the skin, and stop
        if anything hurts. This is not medical advice.
      </Disclaimer>
    </GlowShell>
  );
}