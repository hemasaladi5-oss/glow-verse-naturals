import { Link, createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { GlowShell } from "@/components/GlowShell";
import { Confetti, Disclaimer, ProgressRing } from "@/components/GlowUI";
import { GlowBar } from "@/components/GlowMotion";
import { FaceYogaMedia } from "@/components/FaceYogaMedia";
import { useMarkTask, usePrefixedCompletions } from "@/lib/glow-db";
import {
  durationLabel,
  exerciseById,
  exerciseSeconds,
  faceYogaWorkout,
  nextExerciseId,
  taskKeyFor,
} from "@/lib/face-yoga-workout";
import { todayKey } from "@/lib/wellness";

export const Route = createFileRoute("/face-yoga/$exerciseId")({
  loader: ({ params }) => {
    const exercise = exerciseById(params.exerciseId);
    if (!exercise) throw notFound();
    return { title: exercise.title, benefit: exercise.benefits[0] ?? "" };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Face Yoga"} Workout — Guided Session | GlowVerse` },
      {
        name: "description",
        content: `Follow the guided ${loaderData?.title ?? "face yoga"} workout with an animated demo, countdown timer and voice cues. ${loaderData?.benefit ?? ""}`,
      },
      { property: "og:title", content: `${loaderData?.title ?? "Face yoga"} workout — GlowVerse` },
      {
        property: "og:description",
        content: "Animated demonstration, timed steps and glow point rewards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: () => (
    <GlowShell>
      <p className="glow-card p-6 text-sm">
        We couldn&apos;t load this workout.{" "}
        <Link to="/face-yoga" className="text-primary hover:underline">
          Back to the studio
        </Link>
      </p>
    </GlowShell>
  ),
  notFoundComponent: () => (
    <GlowShell>
      <p className="glow-card p-6 text-sm">
        That workout doesn&apos;t exist.{" "}
        <Link to="/face-yoga" className="text-primary hover:underline">
          Browse all face yoga workouts
        </Link>
      </p>
    </GlowShell>
  ),
  component: WorkoutScreen,
});

function CompletedTick() {
  return (
    <span className="grid size-16 place-items-center rounded-full bg-emerald-500/15">
      <svg viewBox="0 0 24 24" className="size-9 text-emerald-600" aria-hidden>
        <path
          d="M5 13l4 4L19 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-tick"
        />
      </svg>
    </span>
  );
}

function WorkoutScreen() {
  const { exerciseId } = Route.useParams();
  const navigate = useNavigate();
  const exercise = exerciseById(exerciseId)!;
  const today = todayKey();
  const completions = usePrefixedCompletions(`fy:${today}:`);
  const markTask = useMarkTask();

  const total = useMemo(() => exerciseSeconds(exercise), [exercise]);
  const index = faceYogaWorkout.findIndex((item) => item.id === exercise.id);
  const upNextId = nextExerciseId(exercise.id);
  const upNext = upNextId ? exerciseById(upNextId) : null;

  const [stepIndex, setStepIndex] = useState(0);
  const [left, setLeft] = useState(exercise.steps[0]!.seconds);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [voice, setVoice] = useState(false);
  const [burst, setBurst] = useState(0);
  const [autoIn, setAutoIn] = useState<number | null>(null);
  const savedRef = useRef(false);

  const alreadyDone = new Set((completions.data ?? []).map((row) => row.task_key)).has(
    taskKeyFor(exercise.id, today),
  );

  // Reset everything when the route param changes (auto-flow between workouts).
  useEffect(() => {
    setStepIndex(0);
    setLeft(exercise.steps[0]!.seconds);
    setRunning(true);
    setStarted(true);
    setFinished(false);
    setAutoIn(null);
    savedRef.current = false;
  }, [exercise]);

  const speak = useCallback(
    (text: string) => {
      if (!voice || typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    },
    [voice],
  );

  const finish = useCallback(() => {
    setRunning(false);
    setFinished(true);
    setBurst((value) => value + 1);
    speak("Beautiful work. Workout complete.");
    if (!savedRef.current) {
      savedRef.current = true;
      if (!alreadyDone) {
        markTask.mutate({
          taskKey: taskKeyFor(exercise.id, today),
          on: true,
          points: exercise.points,
        });
      }
    }
    if (upNextId) setAutoIn(6);
  }, [alreadyDone, exercise.id, exercise.points, markTask, speak, today, upNextId]);

  // Countdown timer for the active step.
  useEffect(() => {
    if (!running || finished) return;
    const id = window.setInterval(() => {
      setLeft((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, finished]);

  // Advance when a step's countdown reaches zero.
  useEffect(() => {
    if (left > 0 || finished || !started) return;
    if (stepIndex < exercise.steps.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      setLeft(exercise.steps[next]!.seconds);
      speak(exercise.steps[next]!.text);
    } else {
      finish();
    }
  }, [left, finished, started, stepIndex, exercise.steps, speak, finish]);

  // Auto-continue to the next workout, like a fitness app.
  useEffect(() => {
    if (autoIn === null || !upNextId) return;
    if (autoIn === 0) {
      void navigate({ to: "/face-yoga/$exerciseId", params: { exerciseId: upNextId } });
      return;
    }
    const id = window.setTimeout(() => setAutoIn((value) => (value ?? 1) - 1), 1000);
    return () => window.clearTimeout(id);
  }, [autoIn, upNextId, navigate]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const elapsedBefore = exercise.steps
    .slice(0, stepIndex)
    .reduce((sum, step) => sum + step.seconds, 0);
  const elapsed = elapsedBefore + (exercise.steps[stepIndex]!.seconds - left);
  const overall = finished ? 100 : (elapsed / total) * 100;
  const stepProgress = finished
    ? 100
    : ((exercise.steps[stepIndex]!.seconds - left) / exercise.steps[stepIndex]!.seconds) * 100;
  const minutes = String(Math.floor(left / 60)).padStart(2, "0");
  const seconds = String(left % 60).padStart(2, "0");

  function start() {
    setStarted(true);
    setRunning(true);
    speak(exercise.steps[stepIndex]!.text);
  }

  function skipStep() {
    if (stepIndex < exercise.steps.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      setLeft(exercise.steps[next]!.seconds);
      speak(exercise.steps[next]!.text);
    } else {
      finish();
    }
  }

  function reset() {
    setStepIndex(0);
    setLeft(exercise.steps[0]!.seconds);
    setRunning(false);
    setStarted(false);
    setFinished(false);
    setAutoIn(null);
    savedRef.current = false;
  }

  return (
    <GlowShell>
      <Confetti trigger={burst} />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/face-yoga"
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
        >
          <ArrowLeft className="size-4" /> Studio
        </Link>
        <span className="text-xs text-muted-foreground">
          Workout {index + 1} of {faceYogaWorkout.length}
        </span>
        <button
          onClick={() => {
            setVoice((value) => {
              if (value && "speechSynthesis" in window) window.speechSynthesis.cancel();
              return !value;
            });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
        >
          {voice ? <Volume2 className="size-4 text-primary" /> : <VolumeX className="size-4" />}
          Voice guide {voice ? "on" : "off"}
        </button>
      </div>

      <GlowBar value={overall} className="mb-6" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <div className="glow-card p-5">
          <div className={`rounded-[2rem] bg-gradient-to-br p-3 ${exercise.tint}`}>
            <FaceYogaMedia
              media={exercise.media}
              region={exercise.region}
              emoji={exercise.emoji}
              active={running}
            />
          </div>

          <h1 className="mt-4 font-display text-2xl">{exercise.title}</h1>
          <p className="mt-1 text-xs text-muted-foreground">{exercise.muscles}</p>

          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            <span className="rounded-full bg-muted px-2.5 py-1">{durationLabel(total)}</span>
            <span className="rounded-full bg-muted px-2.5 py-1">{exercise.difficulty}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
              <Sparkles className="size-3 text-primary" /> {exercise.points} glow points
            </span>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {exercise.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="glow-card p-5">
          {finished ? (
            <div className="flex flex-col items-center gap-4 py-6 text-center animate-pop">
              <CompletedTick />
              <div>
                <p className="font-display text-2xl">Workout complete 🎉</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {alreadyDone
                    ? "Already logged today — extra reps always welcome."
                    : `+${exercise.points} glow points added to your profile.`}
                </p>
              </div>

              {upNext ? (
                <div className="w-full rounded-2xl bg-muted/60 p-4 text-sm">
                  <p className="text-muted-foreground">Up next</p>
                  <p className="font-display text-lg">
                    {upNext.emoji} {upNext.title}
                  </p>
                  {autoIn !== null ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Starting automatically in {autoIn}s…
                    </p>
                  ) : null}
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    <Link
                      to="/face-yoga/$exerciseId"
                      params={{ exerciseId: upNext.id }}
                      className="inline-flex items-center gap-2 rounded-full gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                    >
                      Continue now <ArrowRight className="size-4" />
                    </Link>
                    <button
                      onClick={() => setAutoIn(null)}
                      className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
                    >
                      Stay here
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/face-yoga"
                  className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  Full studio finished — back to workouts
                </Link>
              )}

              <button
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
              >
                <RotateCcw className="size-4" /> Repeat this workout
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center gap-4">
                <ProgressRing
                  value={stepProgress}
                  size={148}
                  label={`${minutes}:${seconds}`}
                  caption={`Step ${stepIndex + 1} of ${exercise.steps.length}`}
                />
                <p className="max-w-md text-center text-base font-medium">
                  {exercise.steps[stepIndex]!.text}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
                {!started ? (
                  <button
                    onClick={start}
                    className="inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
                  >
                    <Play className="size-4" /> Start
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setRunning((value) => {
                        if (value && "speechSynthesis" in window) window.speechSynthesis.cancel();
                        return !value;
                      });
                      if (!running) speak(exercise.steps[stepIndex]!.text);
                    }}
                    className="inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
                  >
                    {running ? <Pause className="size-4" /> : <Play className="size-4" />}
                    {running ? "Pause" : "Resume"}
                  </button>
                )}
                <button
                  onClick={skipStep}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-3 font-semibold hover:bg-muted"
                >
                  <SkipForward className="size-4" /> Skip step
                </button>
                <button
                  onClick={finish}
                  className="rounded-full border border-border px-4 py-3 font-semibold hover:bg-muted"
                >
                  Finish workout
                </button>
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-3 font-semibold hover:bg-muted"
                >
                  <RotateCcw className="size-4" /> Restart
                </button>
              </div>

              <ol className="mt-6 space-y-2 text-sm">
                {exercise.steps.map((step, position) => (
                  <li
                    key={step.text}
                    className={`flex items-start gap-3 rounded-2xl p-3 transition-colors duration-300 ${
                      position === stepIndex
                        ? "bg-primary/10"
                        : position < stepIndex
                          ? "bg-emerald-500/10"
                          : "bg-muted/40"
                    }`}
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-secondary/25 text-xs font-semibold">
                      {position < stepIndex ? <Check className="size-3" /> : position + 1}
                    </span>
                    <span className={position === stepIndex ? "" : "text-muted-foreground"}>
                      {step.text}
                    </span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                      {step.seconds}s
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>

      <Disclaimer>
        Move slowly, keep hands clean and lightly oiled, and never drag the skin. Stop if you feel
        pain, and skip facial massage over active infections or recent procedures.
      </Disclaimer>
    </GlowShell>
  );
}
