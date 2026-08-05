import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  Clock,
  GraduationCap,
  Heart,
  Languages,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { GlowShell } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { useFavorites, useToggleFavorite } from "@/lib/glow-db";
import { doctorById, doctorDistanceKm, mapsDirectionsUrl } from "@/lib/doctors-directory";
import { useUserLocation } from "@/lib/use-location";

export const Route = createFileRoute("/doctors/$doctorId")({
  validateSearch: (search: Record<string, unknown>) => ({
    book: search['book'] === true || search['book'] === "true" ? true : undefined,
  }),
  loader: ({ params }) => {
    const doctor = doctorById(params.doctorId);
    if (!doctor) throw notFound();
    return { name: doctor.name, specialty: doctor.specialty, clinic: doctor.clinic };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.name ?? "Specialist"} — ${loaderData?.specialty ?? "Doctor"} Profile | GlowVerse`,
      },
      {
        name: "description",
        content: `Profile, experience, education, timings, reviews and appointment booking for ${loaderData?.name ?? "this specialist"} at ${loaderData?.clinic ?? "their clinic"}.`,
      },
      { property: "og:title", content: `${loaderData?.name ?? "Specialist"} — GlowVerse` },
      {
        property: "og:description",
        content: "About, experience, clinic details, reviews and in-app appointment booking.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: () => (
    <GlowShell>
      <p className="glow-card p-6 text-sm">
        We couldn&apos;t load this profile.{" "}
        <Link to="/doctors" className="text-primary hover:underline">
          Back to nearby specialists
        </Link>
      </p>
    </GlowShell>
  ),
  notFoundComponent: () => (
    <GlowShell>
      <p className="glow-card p-6 text-sm">
        That specialist isn&apos;t in the directory.{" "}
        <Link to="/doctors" className="text-primary hover:underline">
          Browse nearby specialists
        </Link>
      </p>
    </GlowShell>
  ),
  component: DoctorProfile,
});

function DoctorProfile() {
  const { doctorId } = Route.useParams();
  const { book } = Route.useSearch();
  const doctor = doctorById(doctorId)!;
  const { coords } = useUserLocation();
  const { data: favorites } = useFavorites();
  const toggleFavorite = useToggleFavorite();

  const [booking, setBooking] = useState(Boolean(book));
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(doctor.timings[0] ?? "");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const saved = (favorites ?? []).some(
    (item) => item.kind === "doctor" && item.item_id === doctor.id,
  );
  const km = doctorDistanceKm(doctor, coords);

  function submit() {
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

      <div className="glow-card p-6">
        <div className="flex flex-wrap items-start gap-5">
          <img
            src={doctor.photo}
            alt={`Portrait of ${doctor.name}, ${doctor.specialty}`}
            className="size-28 rounded-3xl bg-muted object-cover"
          />
          <div className="min-w-0 flex-1">
            <h1 className="flex items-center gap-2 font-display text-2xl">
              {doctor.name} <BadgeCheck className="size-5 text-primary" />
            </h1>
            <p className="text-sm text-muted-foreground">{doctor.qualification}</p>
            <p className="mt-1 text-sm">
              {doctor.specialty} · {doctor.experienceYears} years experience
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                <Star className="size-3.5 fill-current" /> {doctor.rating.toFixed(1)}
              </span>
              <span>{doctor.reviewCount} reviews</span>
              <span>{km} km away</span>
              <span>{doctor.feeInr ? `₹${doctor.feeInr} consultation` : "Fee on request"}</span>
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
          <a
            href={`tel:${doctor.phone}`}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 font-semibold hover:bg-muted"
          >
            <Phone className="size-4" /> {doctor.phone}
          </a>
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
          <a
            href={mapsDirectionsUrl(doctor, coords)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 font-semibold hover:bg-muted"
          >
            <Navigation className="size-4" /> Navigate
          </a>
        </div>
      </div>

      {booking ? (
        <section className="glow-card mt-6 animate-pop p-6">
          <h2 className="font-display text-xl">Request an appointment</h2>
          {confirmed ? (
            <div className="mt-3 rounded-2xl bg-emerald-500/10 p-4 text-sm">
              <p className="font-semibold text-emerald-600">Request saved ✅</p>
              <p className="mt-1 text-muted-foreground">
                {doctor.name} · {date} · {slot}. Please confirm by calling {doctor.phone} — the
                clinic finalises every slot.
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
                <select
                  value={slot}
                  onChange={(event) => setSlot(event.target.value)}
                  className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-2.5 text-sm outline-none focus:border-primary"
                >
                  {doctor.timings.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </select>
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
                  onClick={submit}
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
        <section className="glow-card p-5">
          <h2 className="font-display text-lg">About</h2>
          <p className="mt-2 text-sm text-muted-foreground">{doctor.about}</p>
          <p className="mt-3 text-sm">
            <span className="font-semibold">Focus:</span> {doctor.focus}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Languages className="size-4 text-primary" /> {doctor.languages.join(", ")}
          </p>
        </section>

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
            <li className="rounded-2xl bg-muted/60 p-3">
              {doctor.experienceYears} years of clinical practice
            </li>
          </ul>
        </section>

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
          <p className="mt-3 text-sm text-muted-foreground">
            {doctor.clinic} · {doctor.address}
          </p>
        </section>

        <section className="glow-card p-5">
          <h2 className="font-display text-lg">Clinic</h2>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {doctor.clinicPhotos.map((photo) => (
              <div
                key={photo.caption}
                className="rounded-2xl gradient-glow p-3 text-center text-xs text-muted-foreground"
              >
                <span className="block text-2xl">{photo.emoji}</span>
                {photo.caption}
              </div>
            ))}
          </div>
        </section>

        <section className="glow-card p-5 lg:col-span-2">
          <h2 className="font-display text-lg">Reviews</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {doctor.reviews.map((review) => (
              <article key={review.name} className="rounded-2xl bg-muted/60 p-4 text-sm">
                <p className="flex items-center justify-between font-semibold">
                  {review.name}
                  <span className="inline-flex items-center gap-1 text-amber-500">
                    <Star className="size-3.5 fill-current" /> {review.rating}
                  </span>
                </p>
                <p className="mt-1 text-muted-foreground">{review.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <Disclaimer>
        This is a sample profile shown for demonstration — GlowVerse does not verify, rank or endorse
        individual clinics. Confirm credentials, availability and fees with the clinic directly.
      </Disclaimer>
    </GlowShell>
  );
}
