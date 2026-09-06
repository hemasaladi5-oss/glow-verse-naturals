import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarCheck,
  Heart,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  Search,
  Star,
  Stethoscope,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { useFavorites, useProfile, useToggleFavorite } from "@/lib/glow-db";
import {
  SPECIALTY_FILTERS,
  mapsDirectionsUrl,
  suggestedSpecialties,
  type SpecialtyKey,
} from "@/lib/doctors-directory";
import { useUserLocation } from "@/lib/use-location";
import { searchProviders } from "@/lib/providers.functions";
import type { ProviderDoctor } from "@/lib/providers.server";

export const Route = createFileRoute("/doctors/")({
  head: () => ({
    meta: [
      { title: "Nearby Specialists — Dermatologists, Gynecologists & Endocrinologists | GlowVerse" },
      {
        name: "description",
        content:
          "Find nearby skin, hormone and nutrition specialists inside GlowVerse: profiles, timings, fees, ratings, distance, in-app booking and one-tap calling.",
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

type SearchState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; configured: boolean; reason?: string | undefined; doctors: ProviderDoctor[] };

function DoctorCard({ doctor }: { doctor: ProviderDoctor }) {
  const { data: favorites } = useFavorites();
  const toggleFavorite = useToggleFavorite();
  const saved = new Set(
    (favorites ?? []).filter((item) => item.kind === "doctor").map((item) => item.item_id),
  );
  const isSaved = saved.has(doctor.id);

  return (
    <article className="glow-card glow-lift p-5">
      <Link
        to="/doctors/$doctorId"
        params={{ doctorId: doctor.id }}
        search={{ book: undefined }}
        className="flex items-start gap-4"
      >
        {doctor.photo ? (
          <img
            src={doctor.photo}
            alt={`Portrait of ${doctor.name}`}
            loading="lazy"
            className="size-20 shrink-0 rounded-2xl bg-muted object-cover"
          />
        ) : (
          <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-muted text-primary">
            <Stethoscope className="size-8" />
          </div>
        )}
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-display text-lg leading-tight">
            {doctor.name}
            <BadgeCheck className="size-4 shrink-0 text-primary" />
          </p>
          {doctor.qualification ? (
            <p className="text-xs text-muted-foreground">{doctor.qualification}</p>
          ) : null}
          <p className="mt-1 text-sm capitalize">
            {doctor.specialty}
            {doctor.experienceYears != null ? ` · ${doctor.experienceYears} yrs exp` : ""}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            {doctor.rating != null ? <Stars rating={doctor.rating} /> : null}
            {doctor.reviewCount != null ? <span>({doctor.reviewCount} reviews)</span> : null}
            {doctor.distanceKm != null ? <span>· {doctor.distanceKm} km away</span> : null}
          </p>
        </div>
      </Link>

      <div className="mt-4 grid gap-2 text-xs text-muted-foreground">
        {doctor.clinic || doctor.address ? (
          <p>
            {doctor.clinic ? <span className="font-semibold text-foreground">{doctor.clinic}</span> : null}
            {doctor.clinic && doctor.address ? " · " : null}
            {doctor.address}
          </p>
        ) : null}
        {doctor.timings?.length ? <p>{doctor.timings.join("  ·  ")}</p> : null}
        {doctor.feeInr != null ? <p>Consultation ₹{doctor.feeInr}</p> : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <Link
          to="/doctors/$doctorId"
          params={{ doctorId: doctor.id }}
          search={{ book: undefined }}
          search={{ book: true }}
          className="inline-flex items-center gap-2 rounded-full gradient-primary px-4 py-2 font-semibold text-primary-foreground"
        >
          <CalendarCheck className="size-4" /> Book appointment
        </Link>
        {doctor.phone ? (
          <a
            href={`tel:${doctor.phone}`}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
          >
            <Phone className="size-4" /> Call
          </a>
        ) : null}
        <button
          onClick={() =>
            toggleFavorite.mutate({
              kind: "doctor",
              itemId: doctor.id,
              label: doctor.name,
              on: !isSaved,
            })
          }
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-semibold ${
            isSaved ? "border-transparent bg-primary/15 text-primary" : "border-border hover:bg-muted"
          }`}
        >
          <Heart className={`size-4 ${isSaved ? "fill-current" : ""}`} />
          {isSaved ? "Saved" : "Save"}
        </button>
        <Link
          to="/doctors/$doctorId"
          params={{ doctorId: doctor.id }}
          search={{ book: undefined }}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
        >
          View profile
        </Link>
        {doctor.lat != null && doctor.lng != null ? (
          <a
            href={mapsDirectionsUrl(doctor)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold hover:bg-muted"
          >
            <Navigation className="size-4" /> Navigate
          </a>
        ) : null}
      </div>
    </article>
  );
}

function DoctorsIndex() {
  const { data: profile } = useProfile();
  const { coords, status, request } = useUserLocation();
  const [filter, setFilter] = useState<SpecialtyKey | null>(null);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState<SearchState>({ kind: "idle" });

  const suggested = suggestedSpecialties(profile?.health_conditions);

  async function runSearch(input: { lat?: number; lng?: number; query?: string }) {
    setSearch({ kind: "loading" });
    try {
      const result = await searchProviders({
        data: filter ? { ...input, specialty: filter } : { ...input },
      });
      setSearch({ kind: "done", configured: result.configured, reason: "reason" in result ? result.reason : undefined, doctors: result.doctors });
    } catch {
      setSearch({ kind: "error", message: "Couldn't reach the search service. Check your connection and try again." });
    }
  }

  function handleUseLocation() {
    request();
  }

  function handleManualSearch(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) return;
    void runSearch({ query: query.trim() });
  }

  useEffect(() => {
    if (status === "granted" && coords) {
      void runSearch({ lat: coords.lat, lng: coords.lng });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, coords?.lat, coords?.lng, filter]);

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Real care, when you need it"
        title="Nearby specialists"
        subtitle="Natural care is beautiful for everyday glow — painful, spreading or persistent concerns deserve a qualified doctor. Search here to find real specialists near you."
      />

      <div className="glow-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <MapPin className="size-4 text-primary" />
            {status === "granted" && coords
              ? `Searching near you${profile?.city ? ` · ${profile.city}` : ""}`
              : "Share your location to find specialists nearby"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {status === "denied"
              ? "Location access is unavailable. Search by city or PIN code instead."
              : "Your coordinates stay on this device and are only used to search nearby."}
          </p>
          {suggested.length > 1 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Based on your health profile: {suggested.join(" · ")}
            </p>
          ) : null}
        </div>
        <button
          onClick={handleUseLocation}
          className="rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
        >
          {status === "locating" ? "Locating…" : "Find doctors near me"}
        </button>
      </div>

      <form onSubmit={handleManualSearch} className="glow-card mb-6 flex flex-wrap items-center gap-3 p-4">
        <Search className="size-4 shrink-0 text-primary" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by city, area or PIN code"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
        >
          Search
        </button>
      </form>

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
            className={`rounded-full border px-4 py-2 text-sm capitalize transition-colors ${
              filter === item.key
                ? "border-transparent gradient-primary text-primary-foreground"
                : "border-border hover:bg-muted"
            }`}
          >
            {item.emoji} {item.label}
          </button>
        ))}
      </div>

      {status === "denied" && search.kind === "idle" ? (
        <div className="glow-card mb-6 p-5 text-sm">
          <p className="font-semibold">Location access is unavailable.</p>
          <p className="mt-1 text-muted-foreground">Search by city or PIN code instead using the box above.</p>
        </div>
      ) : null}

      {search.kind === "loading" ? (
        <div className="glow-card flex items-center gap-3 p-6 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Searching for specialists…
        </div>
      ) : null}

      {search.kind === "error" ? (
        <div className="glow-card p-6 text-sm text-destructive">{search.message}</div>
      ) : null}

      {search.kind === "done" && !search.configured ? (
        <div className="glow-card p-6 text-sm">
          <p className="font-semibold">No provider data available</p>
          <p className="mt-1 text-muted-foreground">
            {search.reason ?? "A healthcare directory API isn't connected yet."}
          </p>
        </div>
      ) : null}

      {search.kind === "done" && search.configured && search.doctors.length === 0 ? (
        <div className="glow-card p-6 text-sm text-muted-foreground">
          No providers found for this search. Try a different city, area or PIN code.
        </div>
      ) : null}

      {search.kind === "done" && search.configured && search.doctors.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {search.doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : null}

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
        GlowVerse does not verify, rank or endorse individual clinics. Always confirm credentials,
        timings and fees directly with the clinic. This page is not medical advice.
      </Disclaimer>
    </GlowShell>
  );
}
