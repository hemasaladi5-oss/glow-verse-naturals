import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarCheck,
  Heart,
  MapPin,
  Navigation,
  Phone,
  Star,
  Stethoscope,
} from "lucide-react";
import { useMemo, useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { useFavorites, useProfile, useToggleFavorite } from "@/lib/glow-db";
import {
  SPECIALTY_FILTERS,
  doctorDistanceKm,
  doctorsDirectory,
  mapsDirectionsUrl,
  suggestedSpecialties,
} from "@/lib/doctors-directory";
import { useUserLocation } from "@/lib/use-location";

export const Route = createFileRoute("/doctors/")({
  head: () => ({
    meta: [
      { title: "Nearby Specialists — Dermatologists, Gynecologists & Endocrinologists | GlowVerse" },
      {
        name: "description",
        content:
          "Browse nearby skin, hormone and nutrition specialists inside GlowVerse: profiles, timings, fees, ratings, distance, in-app booking and one-tap calling.",
      },
      { property: "og:title", content: "GlowVerse — Nearby specialists" },
      {
        property: "og:description",
        content: "Dermatologists, gynecologists and endocrinologists with in-app profiles and booking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DoctorsIndex,
});

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
      <Star className="size-3.5 fill-current" /> {rating.toFixed(1)}
    </span>
  );
}

function DoctorsIndex() {
  const { data: profile } = useProfile();
  const { coords, status, request } = useUserLocation();
  const { data: favorites } = useFavorites();
  const toggleFavorite = useToggleFavorite();
  const [filter, setFilter] = useState<string | null>(null);

  const saved = new Set(
    (favorites ?? []).filter((item) => item.kind === "doctor").map((item) => item.item_id),
  );
  const suggested = suggestedSpecialties(profile?.health_conditions);

  const list = useMemo(() => {
    return doctorsDirectory
      .filter((doctor) => (filter ? doctor.specialty === filter : true))
      .map((doctor) => ({ doctor, km: doctorDistanceKm(doctor, coords) }))
      .sort((a, b) => a.km - b.km);
  }, [filter, coords]);

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Real care, when you need it"
        title="Nearby specialists"
        subtitle="Natural care is beautiful for everyday glow — painful, spreading or persistent concerns deserve a qualified doctor. Browse profiles, timings and fees right here, and only open maps when you're ready to travel."
      />

      <div className="glow-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <MapPin className="size-4 text-primary" />
            {status === "granted" && coords
              ? `Showing specialists near you${profile?.city ? ` · ${profile.city}` : ""}`
              : "Share your location to sort by distance"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {status === "denied"
              ? "Location permission was declined — you can still browse every profile below."
              : "Your coordinates stay on this device and are only used to calculate distance."}
          </p>
          {suggested.length > 1 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Based on your health profile: {suggested.join(" · ")}
            </p>
          ) : null}
        </div>
        <button
          onClick={request}
          className="rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
        >
          {status === "locating"
            ? "Locating…"
            : status === "granted"
              ? "Refresh location"
              : "Use my location"}
        </button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter(null)}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
            filter === null
              ? "border-transparent gradient-primary text-primary-foreground"
              : "border-border hover:bg-muted"
          }`}
        >
          All specialists
        </button>
        {SPECIALTY_FILTERS.map((item) => (
          <button
            key={item.key}
            onClick={() => setFilter(item.key)}
            title={item.note}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === item.key
                ? "border-transparent gradient-primary text-primary-foreground"
                : "border-border hover:bg-muted"
            }`}
          >
            {item.emoji} {item.key}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {list.map(({ doctor, km }) => (
          <article key={doctor.id} className="glow-card glow-lift p-5">
            <Link
              to="/doctors/$doctorId"
              params={{ doctorId: doctor.id }}
              className="flex items-start gap-4"
            >
              <img
                src={doctor.photo}
                alt={`Portrait of ${doctor.name}, ${doctor.specialty}`}
                loading="lazy"
                className="size-20 shrink-0 rounded-2xl bg-muted object-cover"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-display text-lg leading-tight">
                  {doctor.name}
                  <BadgeCheck className="size-4 shrink-0 text-primary" />
                </p>
                <p className="text-xs text-muted-foreground">{doctor.qualification}</p>
                <p className="mt-1 text-sm">
                  {doctor.specialty} · {doctor.experienceYears} yrs exp
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <Stars rating={doctor.rating} />
                  <span>({doctor.reviewCount} reviews)</span>
                  <span>· {km} km away</span>
                </p>
              </div>
            </Link>

            <div className="mt-4 grid gap-2 text-xs text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">{doctor.clinic}</span> ·{" "}
                {doctor.address}
              </p>
              <p>{doctor.timings.join("  ·  ")}</p>
              <p>
                {doctor.feeInr ? `Consultation ₹${doctor.feeInr}` : "Fee on request"} ·{" "}
                {doctor.phone}
              </p>
              <p>Focus: {doctor.focus}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Link
                to="/doctors/$doctorId"
                params={{ doctorId: doctor.id }}
                search={{ book: true }}
                className="inline-flex items-center gap-2 rounded-full gradient-primary px-4 py-2 font-semibold text-primary-foreground"
              >
                <CalendarCheck className="size-4" /> Book appointment
              </Link>
              <a
                href={`tel:${doctor.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
              >
                <Phone className="size-4" /> Call
              </a>
              <button
                onClick={() =>
                  toggleFavorite.mutate({
                    kind: "doctor",
                    itemId: doctor.id,
                    label: doctor.name,
                    on: !saved.has(doctor.id),
                  })
                }
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-semibold ${
                  saved.has(doctor.id)
                    ? "border-transparent bg-primary/15 text-primary"
                    : "border-border hover:bg-muted"
                }`}
              >
                <Heart className={`size-4 ${saved.has(doctor.id) ? "fill-current" : ""}`} />
                {saved.has(doctor.id) ? "Saved" : "Save doctor"}
              </button>
              <a
                href={mapsDirectionsUrl(doctor, coords)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
              >
                <Navigation className="size-4" /> Navigate
              </a>
            </div>
          </article>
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
          In an emergency, contact your local emergency number instead of booking.
        </p>
      </div>

      <Disclaimer>
        This directory shows sample specialist profiles for demonstration and is not a verified or
        ranked listing. Always confirm credentials, timings and fees directly with the clinic. This
        page is not medical advice.
      </Disclaimer>
    </GlowShell>
  );
}
