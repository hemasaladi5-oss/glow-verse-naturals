import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  Clock,
  GraduationCap,
  Heart,
  Languages,
  Loader2,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { GlowShell } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { useFavorites, useToggleFavorite } from "@/lib/glow-db";
import { SPECIALTY_GUIDANCE, mapsDirectionsUrl } from "@/lib/doctors-directory";
import { fetchProviderById } from "@/lib/providers.functions";
import type { ProviderDoctor } from "@/lib/providers.server";

export const Route = createFileRoute("/doctors/$doctorId")({
  validateSearch: (search: Record<string, unknown>) => ({
    book: search["book"] === true || search["book"] === "true" ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Specialist Profile | GlowVerse" },
      {
        name: "description",
        content: "Profile, experience, timings and in-app appointment request for this specialist.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DoctorProfile,
});

type LoadState =
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "unavailable" }
  | { kind: "loaded"; doctor: ProviderDoctor };

function DoctorProfile() {
  const { doctorId } = Route.useParams();
  const { book } = Route.useSearch();
  const { data: favorites } = useFavorites();
  const toggleFavorite = useToggleFavorite();

  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [booking, setBooking] = useState(Boolean(book));
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setState({ kind: "loading" });
    fetchProviderById({ data: { id: doctorId } })
      .then((doctor) => {
        if (cancelled) return;
        if (!doctor) {
          setState({ kind: "unavailable" });
          return;
        }
        setState({ kind: "loaded", doctor });
        setSlot(doctor.timings?.[0] ?? "");
      })
      .catch(() => {
        if (!cancelled) setState({ kind: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [doctorId]);

  function submit(doctor: ProviderDoctor) {
    if (!date) {
      toast.error("Pick a preferred date first.");
      return;
    }
    setConfirmed(true);
    toggleFavorite.mutate({
      kind: "appointment",
      itemId: `${doctor.id}:${date}`,
      label: `${doctor.name} · ${date} · ${slot}`,
      on: true,
    });
    toast.success("Appointment request saved 🌸");
  }

  return (
    <GlowShell>
      <Link
        to="/doctors"
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
      >
        <ArrowLeft className="size-4" /> Nearby specialists
      </Link>

      {state.kind === "loading" ? (
        <div className="glow-card flex items-center gap-3 p-6 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Loading profile…
        </div>
      ) : null}

      {state.kind === "error" ? (
        <p className="glow-card p-6 text-sm">
          We couldn&apos;t load this profile. Check your connection and try again.
        </p>
      ) : null}

      {state.kind === "unavailable" ? (
        <div className="glow-card p-6 text-sm">
          <p className="font-semibold">Provider details unavailable</p>
          <p className="mt-1 text-muted-foreground">
            This specialist isn&apos;t available from the connected directory yet, or no healthcare
            directory API is configured.{" "}
            <Link to="/doctors" className="text-primary hover:underline">
              Browse nearby specialists
            </Link>
          </p>
        </div>
      ) : null}

      {state.kind === "loaded" ? (
        <>
          {(() => {
            const doctor = state.doctor;
            const saved = (favorites ?? []).some(
              (item) => item.kind === "doctor" && item.item_id === doctor.id,
            );
            return (
              <>
                <div className="glow-card p-6">
                  <div className="flex flex-wrap items-start gap-5">
                    {doctor.photo ? (
                      <img
                        src={doctor.photo}
                        alt={`Portrait of ${doctor.name}`}
                        className="size-28 rounded-3xl bg-muted object-cover"
                      />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <h1 className="flex items-center gap-2 font-display text-2xl">
                        {doctor.name} <BadgeCheck className="size-5 text-primary" />
                      </h1>
                      {doctor.qualification ? (
                        <p className="text-sm text-muted-foreground">{doctor.qualification}</p>
                      ) : null}
                      <p className="mt-1 text-sm capitalize">
                        {doctor.specialty}
                        {doctor.experienceYears != null ? ` · ${doctor.experienceYears} years experience` : ""}
                      </p>
                      <p className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        {doctor.rating != null ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                            <Star className="size-3.5 fill-current" /> {doctor.rating.toFixed(1)}
                          </span>
                        ) : null}
                        {doctor.reviewCount != null ? <span>{doctor.reviewCount} reviews</span> : null}
                        {doctor.distanceKm != null ? <span>{doctor.distanceKm} km away</span> : null}
                        {doctor.feeInr != null ? <span>₹{doctor.feeInr} consultation</span> : null}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 text-sm">
                    <button
                      onClick={() => setBooking(true)}
                      className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
                    >
                      <CalendarCheck className="size-4" /> Book appointment
                    </button>
                    {doctor.phone ? (
                      <a
                        href={`tel:${doctor.phone}`}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 font-semibold hover:bg-muted"
                      >
                        <Phone className="size-4" /> {doctor.phone}
                      </a>
                    ) : null}
                    <button
                      onClick={() =>
                        toggleFavorite.mutate({
                          kind: "doctor",
                          itemId: doctor.id,
                          label: doctor.name,
                          on: !saved,
                        })
                      }
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-semibold ${
                        saved ? "border-transparent bg-primary/15 text-primary" : "border-border hover:bg-muted"
                      }`}
                    >
                      <Heart className={`size-4 ${saved ? "fill-current" : ""}`} />
                      {saved ? "Saved" : "Save doctor"}
                    </button>
                    {doctor.lat != null && doctor.lng != null ? (
                      <a
                        href={mapsDirectionsUrl(doctor)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 font-semibold hover:bg-muted"
                      >
                        <Navigation className="size-4" /> Navigate
                      </a>
                    ) : null}
                  </div>
                </div>

                {booking ? (
                  <section className="glow-card mt-6 animate-pop p-6">
                    <h2 className="font-display text-xl">Request an appointment</h2>
                    {confirmed ? (
                      <div className="mt-3 rounded-2xl bg-emerald-500/10 p-4 text-sm">
                        <p className="font-semibold text-emerald-600">Request saved ✅</p>
                        <p className="mt-1 text-muted-foreground">
                          {doctor.name} · {date} · {slot}.{" "}
                          {doctor.phone ? `Please confirm by calling ${doctor.phone} — the clinic finalises every slot.` : "The clinic will confirm your slot."}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <label className="block text-sm">
                          <span className="text-muted-foreground">Preferred date</span>
                          <input
                            type="date"
                            value={date}
                            onChange={(event) => setDate(event.target.value)}
                            className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-2.5 text-sm outline-none focus:border-primary"
                          />
                        </label>
                        <label className="block text-sm">
                          <span className="text-muted-foreground">Preferred slot</span>
                          {doctor.timings?.length ? (
                            <select
                              value={slot}
                              onChange={(event) => setSlot(event.target.value)}
                              className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-2.5 text-sm outline-none focus:border-primary"
                            >
                              {doctor.timings.map((time) => (
                                <option key={time}>{time}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              value={slot}
                              onChange={(event) => setSlot(event.target.value)}
                              placeholder="e.g. Morning"
                              className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-2.5 text-sm outline-none focus:border-primary"
                            />
                          )}
                        </label>
                        <label className="block text-sm sm:col-span-2">
                          <span className="text-muted-foreground">Reason (optional)</span>
                          <textarea
                            rows={2}
                            maxLength={300}
                            value={reason}
                            onChange={(event) => setReason(event.target.value)}
                            className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-2.5 text-sm outline-none focus:border-primary"
                          />
                        </label>
                        <div className="sm:col-span-2">
                          <button
                            onClick={() => submit(doctor)}
                            className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                          >
                            <CalendarCheck className="size-4" /> Confirm request
                          </button>
                        </div>
                      </div>
                    )}
                  </section>
                ) : null}

                <div className="mt-6 grid gap-5 lg:grid-cols-2">
                  {doctor.about ? (
                    <section className="glow-card p-5">
                      <h2 className="font-display text-lg">About</h2>
                      <p className="mt-2 text-sm text-muted-foreground">{doctor.about}</p>
                      {doctor.languages?.length ? (
                        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                          <Languages className="size-4 text-primary" /> {doctor.languages.join(", ")}
                        </p>
                      ) : null}
                    </section>
                  ) : null}

                  {doctor.education?.length ? (
                    <section className="glow-card p-5">
                      <h2 className="flex items-center gap-2 font-display text-lg">
                        <GraduationCap className="size-4 text-primary" /> Education & experience
                      </h2>
                      <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                        {doctor.education.map((line) => (
                          <li key={line} className="rounded-2xl bg-muted/60 p-3">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}

                  {doctor.timings?.length ? (
                    <section className="glow-card p-5">
                      <h2 className="flex items-center gap-2 font-display text-lg">
                        <Clock className="size-4 text-primary" /> Available timings
                      </h2>
                      <ul className="mt-2 space-y-2 text-sm">
                        {doctor.timings.map((time) => (
                          <li key={time} className="rounded-2xl bg-muted/60 p-3">
                            {time}
                          </li>
                        ))}
                      </ul>
                      {doctor.clinic || doctor.address ? (
                        <p className="mt-3 text-sm text-muted-foreground">
                          {doctor.clinic}
                          {doctor.clinic && doctor.address ? " · " : null}
                          {doctor.address}
                        </p>
                      ) : null}
                    </section>
                  ) : null}
                </div>
              </>
            );
          })()}
        </>
      ) : null}

      <section className="glow-card mt-6 p-5">
        <h2 className="font-display text-lg">When to see which specialist</h2>
        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          {SPECIALTY_GUIDANCE.map((item) => (
            <li key={item.concern} className="rounded-2xl bg-muted/60 p-3 capitalize">
              {item.concern} → {item.specialty}
            </li>
          ))}
        </ul>
      </section>

      <div className="glow-card mt-6 p-5">
        <p className="text-sm font-semibold">Medical red flags — see a doctor promptly</p>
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
      </div>

      <Disclaimer>
        GlowVerse does not verify, rank or endorse individual clinics. Confirm credentials,
        availability and fees with the clinic directly.
      </Disclaimer>
    </GlowShell>
  );
}
