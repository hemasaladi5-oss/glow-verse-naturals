import { createFileRoute } from "@tanstack/react-router";
import { Droplets } from "lucide-react";
import { useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { nutrition } from "@/lib/glow-data";

export const Route = createFileRoute("/nutrition")({
  head: () => ({
    meta: [
      { title: "Glow From Within — Skin-Friendly Food & Hydration | GlowVerse" },
      {
        name: "description",
        content:
          "Fruits, veggies, seeds, healthy fats, herbal drinks, smoothies, detox waters, a weekly glow diet plan and a hydration tracker.",
      },
      { property: "og:title", content: "Glow From Within — GlowVerse" },
      {
        property: "og:description",
        content: "Eat your glow: vitamin C, E, zinc, iron, omega-3 and antioxidants.",
      },
    ],
  }),
  component: NutritionPage,
});

function NutritionPage() {
  const [glasses, setGlasses] = useState(5);

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Glow from within"
        title="Your glow starts on the plate"
        subtitle="Vitamin C, vitamin E, zinc, iron, omega-3 and antioxidants — from real, everyday food."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {nutrition.groups.map((group) => (
          <article key={group.title} className="glow-card glow-lift p-6">
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{group.why}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full bg-muted px-3 py-1 text-xs">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <article className="glow-card p-6">
          <h3 className="text-lg font-semibold">Smoothies, juices & detox waters</h3>
          <div className="mt-3 space-y-3">
            {nutrition.drinks.map((drink) => (
              <div key={drink.name} className="rounded-2xl bg-muted/60 p-4 text-sm">
                <p className="font-semibold">{drink.name}</p>
                <p className="mt-1 text-muted-foreground">{drink.recipe}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="glow-card p-6">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Droplets className="size-5 text-primary" /> Hydration tracker
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {(glasses * 0.25).toFixed(2)} L of your 3 L goal
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 12 }, (_, index) => (
              <button
                key={index}
                aria-label={`Set ${index + 1} glasses`}
                onClick={() => setGlasses(index + 1)}
                className={`size-8 rounded-full transition-colors ${
                  index < glasses ? "gradient-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Tip: one glass before every meal is the easiest habit to keep.
          </p>
        </article>
      </div>

      <article className="glow-card mt-6 p-6">
        <h3 className="text-lg font-semibold">Weekly glow diet plan</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {nutrition.weekPlan.map((day) => (
            <div key={day.day} className="rounded-2xl border border-border/70 p-4 text-sm">
              <p className="font-semibold">{day.day}</p>
              <p className="mt-1 text-muted-foreground">{day.plan}</p>
            </div>
          ))}
        </div>
      </article>
    </GlowShell>
  );
}