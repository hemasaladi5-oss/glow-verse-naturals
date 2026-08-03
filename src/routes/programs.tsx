import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { ChallengeCheck, GlowBar, GlowPopup } from "@/components/GlowMotion";
import { Confetti, Disclaimer, ProgressRing } from "@/components/GlowUI";
import { buildProgram, programs } from "@/lib/glow-data";
import { useMarkTask, usePrefixedCompletions, useSession, useStreaks } from "@/lib/glow-db";
import {
  completedDays,
  isDayComplete,
  programTaskKey,
  unlockedDay,
  type ProgramSlot,
} from "@/lib/glow-program";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Natural Glow Programs — 7, 14 & 30 Day Challenges | GlowVerse" },
      {
        name: "description",
        content:
          "Day-by-day glow challenges with morning routines, homemade remedies, food, water goals, face yoga, meditation, sleep and affirmations.",
      },
      { property: "og:title", content: "GlowVerse Natural Glow Programs" },
      {
        property: "og:description",
        content: "7-day glow, 14-day clear skin and 30-day natural transformation plans.",
      },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  const [active, setActive] = useState(programs[0]!.id);
  const program = programs.find((item) => item.id === active)!;
  const days = buildProgram(program.days);

  const session = useSession();
  const completions = usePrefixedCompletions(`prog:${active}:`);
  const markTask = useMarkTask();
  const streaks = useStreaks();
  const [burst, setBurst] = useState(0);
  const [popup, setPopup] = useState<{ title: string; message?: string } | null>(null);

  const done = new Set((completions.data ?? []).map((row) => row.task_key));
  const current = unlockedDay(active, program.days, done);
  const finished = completedDays(active, program.days, done);
  const percent = (finished / program.days) * 100;
  const streak = streaks.data?.find((item) => item.kind === "skincare")?.current_count ?? 0;

  function toggleSlot(day: number, slot: ProgramSlot) {
    const key = programTaskKey(active, day, slot);
    const isDone = done.has(key);
    markTask.mutate(
      { taskKey: key, on: !isDone, points: isDone ? 0 : 10 },
      {
        onSuccess: () => {
          if (isDone) return;
          const next = new Set(done);
          next.add(key);
          if (isDayComplete(active, day, next)) {
            setBurst((value) => value + 1);
            setPopup({
              title: "🎉 Congratulations! You completed today's Glow Challenge!",
              message:
                day < program.days
                  ? `Day ${day + 1} is now unlocked. +20 glow points earned.`
                  : "You finished the entire program — glow unlocked! 🏆",
            });
          } else {
            setPopup({
              title: "🌿 One challenge down!",
              message: "Finish the second challenge to unlock the next day.",
            });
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
        title={popup?.title ?? ""}
        message={popup?.message}
        onClose={() => setPopup(null)}
      />
      <SectionTitle
        eyebrow="Natural glow programs"
        title="Unlock one day at a time"
        subtitle="Complete both daily challenges to unlock tomorrow. No skipping ahead — consistency is the whole point."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {programs.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`glow-card glow-lift p-5 text-left ${
              item.id === active ? "ring-2 ring-primary" : ""
            }`}
          >
            <p className="font-display text-xl">{item.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{item.blurb}</p>
          </button>
        ))}
      </div>

      <div className="glow-card mt-6 flex flex-wrap items-center gap-6 p-6">
        <ProgressRing value={percent} size={112} caption="complete" />
        <div className="min-w-[12rem] flex-1 space-y-2">
          <p className="font-display text-2xl">
            Day {current} of {program.days}
          </p>
          <p className="text-sm text-muted-foreground">
            {program.days - finished} days remaining · {Math.round(percent)}% progress · 🔥 {streak}-day
            streak
          </p>
          <GlowBar value={percent} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {days.map((day) => {
            const complete = isDayComplete(active, day.day, done);
            return (
              <span
                key={day.day}
                title={`Day ${day.day}`}
                className={`grid size-7 place-items-center rounded-lg text-[10px] font-semibold transition-colors ${
                  complete
                    ? "bg-emerald-500 text-white"
                    : day.day === current
                      ? "bg-primary/25 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {day.day}
              </span>
            );
          })}
        </div>
      </div>

      {session === null ? (
        <p className="glow-card mt-4 p-5 text-sm text-muted-foreground">
          <Link to="/auth" search={{ redirect: undefined }} className="font-semibold text-primary">
            Sign in
          </Link>{" "}
          to start a program and save your daily progress, points and streaks.
        </p>
      ) : null}

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {days.map((day) => {
          const locked = day.day > current;
          const complete = isDayComplete(active, day.day, done);
          const waterKey = programTaskKey(active, day.day, "water");
          const remedyKey = programTaskKey(active, day.day, "remedy");

          return (
          <article
            key={day.day}
            className={`glow-card p-5 text-sm transition-all ${
              locked ? "opacity-60" : "glow-lift"
            } ${complete ? "ring-1 ring-emerald-400/60" : ""}`}
          >
            <p className="flex items-center gap-2 font-display text-lg">
              Day {day.day}
              {locked ? <Lock className="size-4 text-muted-foreground" /> : null}
              {complete ? <span className="text-sm text-emerald-600">✓ complete</span> : null}
            </p>
            {locked ? (
              <p className="mt-2 text-muted-foreground">
                Finish Day {current} to unlock this day.
              </p>
            ) : (
              <>
            <dl className="mt-3 space-y-1.5 text-muted-foreground">
              <div>
                <dt className="inline font-semibold text-foreground">Morning: </dt>
                <dd className="inline">{day.morning}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-foreground">Remedy: </dt>
                <dd className="inline">{day.remedy}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-foreground">Food: </dt>
                <dd className="inline">{day.food}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-foreground">Water: </dt>
                <dd className="inline">{day.water}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-foreground">Face yoga: </dt>
                <dd className="inline">{day.faceYoga}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-foreground">Meditation: </dt>
                <dd className="inline">{day.meditation}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-foreground">Sleep: </dt>
                <dd className="inline">{day.sleep}</dd>
              </div>
            </dl>
            <p className="mt-3 rounded-2xl bg-muted/60 p-3 font-display">“{day.affirmation}”</p>

            <div className="mt-4 space-y-2">
              <ChallengeCheck
                checked={done.has(waterKey)}
                disabled={!session}
                onToggle={() => toggleSlot(day.day, "water")}
                title={`Challenge 1 — drink ${day.water} of water`}
                detail="Sip through the day, not all at once."
              />
              <ChallengeCheck
                checked={done.has(remedyKey)}
                disabled={!session}
                onToggle={() => toggleSlot(day.day, "remedy")}
                title={`Challenge 2 — ${day.remedy} + ${day.faceYoga}`}
                detail="Patch-test any new ingredient first."
              />
            </div>
              </>
            )}
          </article>
          );
        })}
      </div>

      <Disclaimer />
    </GlowShell>
  );
}