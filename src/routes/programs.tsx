import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { buildProgram, programs } from "@/lib/glow-data";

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

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Natural glow programs"
        title="Pick a challenge and glow on schedule"
        subtitle="Every day gives you a routine, a remedy, food, water, face yoga, meditation, sleep target and an affirmation."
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

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {days.map((day) => (
          <article key={day.day} className="glow-card p-5 text-sm">
            <p className="font-display text-lg">Day {day.day}</p>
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
          </article>
        ))}
      </div>
    </GlowShell>
  );
}