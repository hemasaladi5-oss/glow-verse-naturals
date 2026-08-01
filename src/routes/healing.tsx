import { createFileRoute } from "@tanstack/react-router";
import { Leaf, ShieldAlert } from "lucide-react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { concerns, remedies } from "@/lib/glow-data";

export const Route = createFileRoute("/healing")({
  head: () => ({
    meta: [
      { title: "Natural Healing Plan — Ayurvedic & Homemade Skin Care | GlowVerse" },
      {
        name: "description",
        content:
          "For each skin concern: why it happens, natural ingredients, homemade face packs, morning, night and weekly routines, plus safety advice.",
      },
      { property: "og:title", content: "GlowVerse Natural Healing Plan" },
      {
        property: "og:description",
        content: "Homemade and Ayurvedic routines for acne, pigmentation, dark circles and more.",
      },
    ],
  }),
  component: HealingPage,
});

function HealingPage() {
  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Natural healing plan"
        title="Kitchen and herbs first — never chemicals first"
        subtitle="Pick your concern and follow the routine. Patch-test every new ingredient behind your ear for 24 hours."
      />

      <div className="glow-card mb-6 flex gap-3 p-5 text-sm">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" />
        <p>
          These plans support visible cosmetic concerns and healthy habits. They are not a medical
          diagnosis. If a concern is painful, spreading or lasts beyond 8 weeks, please consult a
          qualified dermatologist.
        </p>
      </div>

      <div className="space-y-5">
        {concerns.map((concern) => {
          const linked = concern.remedyIds
            .map((id) => remedies.find((remedy) => remedy.id === id))
            .filter(Boolean);

          return (
            <article key={concern.name} className="glow-card p-6">
              <h3 className="flex items-center gap-2 text-xl font-semibold">
                <Leaf className="size-5 text-primary" /> {concern.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Why it may happen: </span>
                {concern.why}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {concern.ingredients.map((item) => (
                  <span key={item} className="rounded-full bg-muted px-3 py-1 text-xs">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Morning", value: concern.morning },
                  { label: "Night", value: concern.night },
                  { label: "Weekly", value: concern.weekly },
                ].map((routine) => (
                  <div key={routine.label} className="rounded-2xl bg-muted/60 p-4 text-sm">
                    <p className="font-semibold">{routine.label}</p>
                    <p className="mt-1 text-muted-foreground">{routine.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {linked.map((remedy) => (
                  <div key={remedy!.id} className="rounded-2xl border border-border/70 p-4 text-sm">
                    <p className="font-semibold">{remedy!.title}</p>
                    <p className="mt-1 text-muted-foreground">
                      {remedy!.ingredients.join(" · ")}
                    </p>
                    <p className="mt-1 text-muted-foreground">{remedy!.preparation}</p>
                    <p className="mt-1 text-muted-foreground">{remedy!.application}</p>
                    <p className="mt-1 text-muted-foreground">
                      {remedy!.frequency} · {remedy!.skinTypes.join(", ")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span>
                  <strong className="text-foreground">Visible improvement:</strong>{" "}
                  {concern.timeline}
                </span>
                <span>
                  <strong className="text-foreground">Lifestyle factors:</strong>{" "}
                  {concern.lifestyle.join(", ")}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </GlowShell>
  );
}