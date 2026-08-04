import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, MapPin, Phone, Stethoscope } from "lucide-react";
import { useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { useProfile } from "@/lib/glow-db";
import { focusFor } from "@/lib/health-personalization";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Find a Dermatologist or Endocrinologist Near You | GlowVerse" },
      {
        name: "description",
        content:
          "Search verified skin, hormone and nutrition specialists near your city when a concern needs real medical care — GlowVerse guidance is wellness, not diagnosis.",
      },
      { property: "og:title", content: "GlowVerse — Find a specialist near you" },
      {
        property: "og:description",
        content: "Dermatologists, endocrinologists and dietitians near your location.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DoctorsPage,
});

const SPECIALTIES = [
  { key: "dermatologist", label: "Dermatologist", emoji: "🧑‍⚕️", note: "Acne, pigmentation, eczema, hair loss" },
  { key: "endocrinologist", label: "Endocrinologist", emoji: "🦋", note: "Thyroid, PCOS/PCOD, hormones" },
  { key: "gynecologist", label: "Gynecologist", emoji: "🌼", note: "Periods, PCOS, pregnancy skin changes" },
  { key: "dietitian", label: "Dietitian", emoji: "🥗", note: "Nutrition-led skin and gut support" },
  { key: "ayurvedic doctor", label: "Ayurvedic doctor", emoji: "🌿", note: "Classical herbal treatment plans" },
] as const;

function DoctorsPage() {
  const { data: profile } = useProfile();
  const [place, setPlace] = useState("");
  const [locating, setLocating] = useState(false);

  const where = place.trim() || [profile?.city, profile?.country].filter(Boolean).join(", ");
  const suggested = focusFor(profile?.health_conditions).map((item) => item.specialist);

  function mapsUrl(specialty: string) {
    const query = where ? `${specialty} near ${where}` : `${specialty} near me`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function useMyLocation() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPlace(
          `${position.coords.latitude.toFixed(4)},${position.coords.longitude.toFixed(4)}`,
        );
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 8000 },
    );
  }

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Real care, when you need it"
        title="Find a specialist near you"
        subtitle="Natural care is beautiful for everyday glow — but painful, spreading or persistent concerns deserve a qualified doctor. Search trusted clinics in your area in one tap."
      />

      <div className="glow-card p-5">
        <label className="flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-4 text-primary" /> Your city
          </span>
          <input
            value={place}
            onChange={(event) => setPlace(event.target.value.slice(0, 80))}
            placeholder={
              [profile?.city, profile?.country].filter(Boolean).join(", ") || "e.g. Pune, India"
            }
            className="min-w-0 flex-1 rounded-2xl border border-border bg-card/70 px-4 py-2.5 outline-none focus:border-primary"
          />
          <button
            onClick={useMyLocation}
            className="rounded-full border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
          >
            {locating ? "Locating…" : "Use my location"}
          </button>
        </label>
        {suggested.length > 0 ? (
          <p className="mt-3 text-xs text-muted-foreground">
            Based on your profile, these may help most: {suggested.join(" · ")}
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SPECIALTIES.map((item) => (
          <a
            key={item.key}
            href={mapsUrl(item.key)}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-card glow-lift flex items-start gap-4 p-5"
          >
            <span className="animate-float grid size-12 shrink-0 place-items-center rounded-2xl bg-muted text-xl">
              {item.emoji}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg">{item.label}</span>
              <span className="block text-xs text-muted-foreground">{item.note}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-xs text-primary">
                Search nearby <ExternalLink className="size-3" />
              </span>
            </span>
          </a>
        ))}
      </div>

      <div className="glow-card mt-6 p-5">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Stethoscope className="size-4 text-primary" /> See a doctor promptly if you notice
        </p>
        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          {[
            "Painful, deep or cystic acne that leaves scars",
            "A mole changing shape, colour or size",
            "Sudden hair loss or bald patches",
            "Spreading rash, blisters, oozing or fever",
            "Severe reaction after any product or remedy",
            "Skin changes with fatigue, weight or period changes",
          ].map((line) => (
            <li key={line} className="rounded-2xl bg-muted/60 p-3">
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Phone className="size-3.5 shrink-0 text-primary" />
          In an emergency, contact your local emergency number instead of searching.
        </p>
      </div>

      <Disclaimer>
        GlowVerse does not verify, rank or endorse individual clinics — searches open in Google Maps
        so you can check reviews and credentials yourself. This page is not medical advice.
      </Disclaimer>
    </GlowShell>
  );
}
