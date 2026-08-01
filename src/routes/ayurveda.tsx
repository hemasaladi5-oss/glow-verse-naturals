import { createFileRoute } from "@tanstack/react-router";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { ayurvedaHub } from "@/lib/glow-data";

export const Route = createFileRoute("/ayurveda")({
  head: () => ({
    meta: [
      { title: "Ayurveda Hub — Herbs, Rituals & Face Yoga | GlowVerse" },
      {
        name: "description",
        content:
          "Daily and seasonal Ayurvedic skincare, herbs, herbal oils, face massage, face yoga, breathwork, meditation and sleep habits.",
      },
      { property: "og:title", content: "GlowVerse Ayurveda Hub" },
      {
        property: "og:description",
        content: "Ayurvedic rituals, herbs and face yoga for naturally glowing skin.",
      },
    ],
  }),
  component: AyurvedaPage,
});

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="glow-card glow-lift p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function AyurvedaPage() {
  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Ayurveda hub"
        title="Ancient rituals, Gen Z routine"
        subtitle="Balance your dosha, cool the heat, and let herbs do the heavy lifting."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <List title="Daily Ayurvedic skincare" items={ayurvedaHub.daily} />
        <List title="Seasonal skincare" items={ayurvedaHub.seasonal} />
        <article className="glow-card glow-lift p-6 md:col-span-2">
          <h3 className="text-lg font-semibold">Ayurvedic herbs</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ayurvedaHub.herbs.map((herb) => (
              <div key={herb.name} className="rounded-2xl bg-muted/60 p-4 text-sm">
                <p className="font-semibold">{herb.name}</p>
                <p className="mt-1 text-muted-foreground">{herb.use}</p>
              </div>
            ))}
          </div>
        </article>
        <List title="Herbal oils & masks" items={ayurvedaHub.oils} />
        <List title="Face massage technique" items={ayurvedaHub.massage} />
        <List title="Face yoga" items={ayurvedaHub.faceYoga} />
        <List title="Breathing & meditation" items={ayurvedaHub.breath} />
        <List title="Sleep, stress & habits" items={ayurvedaHub.lifestyle} />
      </div>
    </GlowShell>
  );
}