import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Loader2, RefreshCcw, ScanFace, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { RemedyCard } from "@/components/RemedyCard";
import { useSaveScan, useSession } from "@/lib/glow-db";
import type { Remedy } from "@/lib/glow-data";
import {
  DEFAULT_LIFESTYLE,
  DEFAULT_ROUTINE,
  DEFAULT_TIMELINE,
  fallbackConcern,
  type TimelineStep,
} from "@/lib/scan-plan";

export const Route = createFileRoute("/scan")({
  head: () => ({
    meta: [
      { title: "AI Face Scan — Visible Skin Concerns | GlowVerse" },
      {
        name: "description",
        content:
          "AI-assisted cosmetic observation: visible concerns, possible contributing factors and a complete natural-care plan with routines and a progress timeline.",
      },
      { property: "og:title", content: "GlowVerse AI Face Scan" },
      {
        property: "og:description",
        content: "A complete personalized natural-care plan from your selfie scan.",
      },
    ],
  }),
  component: ScanPage,
});

type ScanConcern = {
  name: string;
  label?: string;
  severity: string;
  areas: string[];
  why: string;
  factors?: string[];
  remedy?: {
    title: string;
    ingredients?: string[];
    preparation?: string;
    application?: string;
    leaveOn?: string;
    frequency?: string;
    benefits?: string;
    precautions?: string;
    skinTypes?: string[];
  };
};

type ScanResult = {
  skinType?: string;
  healthScore?: number;
  summary?: string;
  concerns?: ScanConcern[];
  lifestyleFactors?: string[];
  naturalFocus?: string[];
  therapyPlan?: {
    morning?: string[];
    night?: string[];
    weekly?: string[];
    remedies?: {
      title: string;
      ingredients?: string[];
      preparation?: string;
      application?: string;
      frequency?: string;
      benefits?: string;
      skinTypes?: string[];
    }[];
    foods?: string[];
    avoid?: string[];
    faceYoga?: string[];
    waterLitres?: number;
    sleepHours?: number;
    timeline?: string;
    affirmation?: string;
  };
  timeline?: TimelineStep[];
  error?: string;
};

const PROGRAM_OPTIONS = [
  { id: "7-day-glow", label: "7-Day Glow Kickstart", days: 7 },
  { id: "14-day-clear", label: "14-Day Clear Skin Reset", days: 14 },
  { id: "30-day-transform", label: "30-Day Natural Transformation", days: 30 },
];

const PERSISTENT_HINTS = ["noticeable", "moderate", "severe", "painful", "worsening", "worse"];
const MAX_PROJECTION_IMAGE_BYTES = 10 * 1024 * 1024;

function validateProjectionPhoto(image: string): string | null {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/i.exec(image);
  const base64 = match?.[2];
  if (!base64 || base64.length % 4 !== 0) {
    return "Use a JPEG, PNG, or WebP photo for an AI projection.";
  }

  const paddingBytes = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  const imageBytes = (base64.length / 4) * 3 - paddingBytes;
  if (imageBytes > MAX_PROJECTION_IMAGE_BYTES) {
    return "Choose a photo smaller than 10 MB to create a projection.";
  }

  return null;
}

function isProjectionImageSource(source: string): boolean {
  if (/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(source)) return true;
  try {
    return new URL(source).protocol === "https:";
  } catch {
    return false;
  }
}

function toRemedy(
  item: { title: string; ingredients?: string[]; preparation?: string; application?: string; frequency?: string; benefits?: string; skinTypes?: string[] },
  index: number,
): Remedy {
  return {
    id: `scan-remedy-${index}`,
    title: item.title,
    category: "Face Pack",
    concerns: [],
    skinTypes: item.skinTypes ?? ["All skin types"],
    ingredients: item.ingredients ?? [],
    preparation: item.preparation ?? "Mix into a smooth paste.",
    application: item.application ?? "Apply on clean skin, rinse with cool water.",
    frequency: item.frequency ?? "2 times a week",
    benefits: item.benefits ?? "Supports a natural, healthy glow.",
    time: "10 min",
  };
}

function concernRemedyToRemedy(concern: ScanConcern, fallback: ReturnType<typeof fallbackConcern>): Remedy {
  const remedy = concern.remedy;
  return {
    id: `concern-${concern.name}`,
    title: remedy?.title ?? fallback.remedy.title,
    category: "Face Pack",
    concerns: [concern.name],
    skinTypes: remedy?.skinTypes ?? fallback.remedy.skinTypes,
    ingredients: remedy?.ingredients ?? fallback.remedy.ingredients,
    preparation: remedy?.preparation ?? fallback.remedy.preparation,
    application: `${remedy?.application ?? fallback.remedy.application} Leave on for ${
      remedy?.leaveOn ?? fallback.remedy.leaveOn
    }.`,
    frequency: remedy?.frequency ?? fallback.remedy.frequency,
    benefits: `${remedy?.benefits ?? fallback.remedy.benefits} ${
      remedy?.precautions ?? fallback.remedy.precautions
    }`,
    time: remedy?.leaveOn ?? fallback.remedy.leaveOn,
  };
}

function PlanList({ title, items }: { title: string; items?: string[] | undefined }) {
  if (!items?.length) return null;
  return (
    <div className="rounded-2xl bg-muted/60 p-4 text-sm">
      <p className="font-semibold">{title}</p>
      <ul className="mt-2 space-y-1 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden className="text-primary">
              •
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimelineStepper({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.milestone} className="glow-card p-4 text-sm">
          <span className="mb-2 grid size-7 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
            {index + 1}
          </span>
          <p className="font-semibold">{step.milestone}</p>
          <p className="mt-1 text-muted-foreground">{step.expected}</p>
        </li>
      ))}
    </ol>
  );
}

function ScanPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shot, setShot] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [selectedProgram, setSelectedProgram] = useState(PROGRAM_OPTIONS[0]!.id);
  const [projection, setProjection] = useState<string | null>(null);
  const [projectionBusy, setProjectionBusy] = useState(false);
  const [projectionError, setProjectionError] = useState<string | null>(null);
  const projectionRequestRef = useRef(false);
  const [projectionAspectRatio, setProjectionAspectRatio] = useState(1);
  const session = useSession();
  const saveScan = useSaveScan();

  const timeline = result?.timeline?.length ? result.timeline : DEFAULT_TIMELINE;

  const enrichedConcerns = useMemo(() => {
    if (!result?.concerns?.length) return [];
    return result.concerns.map((concern) => ({
      concern,
      fallback: fallbackConcern(concern.name),
    }));
  }, [result?.concerns]);

  const hasPersistentConcern = useMemo(
    () =>
      (result?.concerns ?? []).some((concern) =>
        PERSISTENT_HINTS.some((hint) => concern.severity?.toLowerCase().includes(hint)),
      ),
    [result?.concerns],
  );

  // Persist the original scan (untouched photo + raw analysis) once per result.
  useEffect(() => {
    if (!result || !session) return;
    saveScan.mutate({
      ...(result.skinType ? { skinType: result.skinType } : {}),
      ...(typeof result.healthScore === "number" ? { healthScore: result.healthScore } : {}),
      ...(result.summary ? { summary: result.summary } : {}),
      ...(shot ? { imageUrl: shot } : {}),
      result: {
        original: result,
        originalImageStored: Boolean(shot),
        capturedAt: new Date().toISOString(),
        selectedRoutine: selectedProgram,
        projectionIsIllustrativeOnly: true,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, Boolean(session)]);

  const startCamera = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 720, height: 720 },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStreaming(true);
    } catch {
      setError("Camera permission is needed for the scan. You can also upload a selfie below.");
    }
  }, []);

  function stopCamera() {
    const stream = videoRef.current?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((track) => track.stop());
    setStreaming(false);
  }

  async function analyze(dataUrl: string) {
    setShot(dataUrl);
    setBusy(true);
    setError(null);
    setResult(null);
    setProjection(null);
    setProjectionError(null);
    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl }),
      });
      const data = (await response.json()) as ScanResult;
      if (!response.ok || data.error) {
        setError(
          data.error === "no_face"
            ? "We couldn't find a face — try better lighting and face the camera."
            : "The scan couldn't complete right now. Please try again in a moment.",
        );
      } else {
        setResult(data);
      }
    } catch {
      setError("Network hiccup — please try the scan again.");
    } finally {
      setBusy(false);
    }
  }

  async function requestProjection() {
    if (!shot || projectionRequestRef.current) return;
    const validationError = validateProjectionPhoto(shot);
    if (validationError) {
      setProjectionError(validationError);
      setProjection(null);
      return;
    }

    projectionRequestRef.current = true;
    setProjectionBusy(true);
    setProjectionError(null);
    setProjection(null);
    try {
      const response = await fetch("/api/projection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: shot }),
      });
      const data = (await response.json().catch(() => null)) as {
        image?: unknown;
        message?: unknown;
      } | null;

      if (!response.ok) {
        setProjectionError(
          typeof data?.message === "string"
            ? data.message
            : "We couldn't create your projection right now. Your original photo is unchanged; please retry.",
        );
        return;
      }

      if (typeof data?.image !== "string" || !isProjectionImageSource(data.image)) {
        setProjectionError(
          "The image service returned no usable projection. Your original photo is unchanged; please retry.",
        );
        return;
      }

      setProjection(data.image);
    } catch {
      setProjectionError(
        "We couldn't reach the projection service. Your original photo is unchanged; please retry.",
      );
    } finally {
      projectionRequestRef.current = false;
      setProjectionBusy(false);
    }
  }

  function capture() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 720;
    canvas.height = video.videoHeight || 720;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    stopCamera();
    void analyze(canvas.toDataURL("image/jpeg", 0.85));
  }

  function onUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => void analyze(String(reader.result));
    reader.readAsDataURL(file);
  }

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="AI-assisted cosmetic observation"
        title="Scan My Skin Naturally"
        subtitle="Good daylight, no makeup, hair tied back. This is an AI-assisted cosmetic observation — never a medical diagnosis."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="glow-card p-6">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl bg-muted">
            {shot && !streaming ? (
              <img src={shot} alt="Captured selfie" className="h-full w-full object-cover" />
            ) : (
              <video
                ref={videoRef}
                playsInline
                muted
                className="h-full w-full scale-x-[-1] object-cover"
              />
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 grid place-items-center"
            >
              <div className="h-3/4 w-3/5 rounded-[50%] border-2 border-dashed border-primary/70" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {!streaming ? (
              <button
                type="button"
                onClick={startCamera}
                aria-label={shot ? "Scan my skin again with the camera" : "Start camera and scan my skin"}
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
              >
                <ScanFace aria-hidden className="size-4" /> {shot ? "Scan again" : "Scan My Skin Naturally"}
              </button>
            ) : (
              <button
                type="button"
                onClick={capture}
                aria-label="Capture photo and analyse my skin"
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
              >
                <Camera aria-hidden className="size-4" /> Capture
              </button>
            )}
            <label
              htmlFor="scan-upload"
              className="focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--ring)] inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-muted"
            >
              <RefreshCcw aria-hidden className="size-4" /> Upload a selfie
              <input
                id="scan-upload"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={onUpload}
              />
            </label>
          </div>


          <p className="mt-4 text-center text-xs text-muted-foreground">
            Align your face inside the oval guide, then capture.
          </p>
          <p role="alert" className="mt-3 text-center text-sm text-destructive">
            {error}
          </p>
        </div>

        <div
          className="glow-card p-6"
          aria-live="polite"
          aria-busy={busy}
          aria-label="Scan results"
        >
          {busy ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 aria-hidden className="size-4 animate-spin" /> Reading your skin gently…
            </p>
          ) : result ? (
            <div>
              <div className="flex flex-wrap items-end gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Skin Health Score</p>
                  <p className="text-4xl font-semibold text-gradient">{result.healthScore ?? "—"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Skin Type</p>
                  <p className="text-xl font-semibold">{result.skinType ?? "—"}</p>
                </div>
              </div>
              {result.summary ? <p className="mt-4 text-sm">{result.summary}</p> : null}

              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Detected concerns
              </p>
              <div className="mt-2 space-y-3">
                {enrichedConcerns.map(({ concern, fallback }) => (
                  <div key={concern.name} className="rounded-2xl bg-muted/60 p-4 text-sm">
                    <p className="flex flex-wrap items-center gap-2 font-semibold">
                      {concern.label ?? fallback.label}
                      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">
                        {concern.severity}
                      </span>
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      Areas: {concern.areas?.join(", ") || fallback.areas.join(", ")}
                    </p>
                    <p className="mt-1 text-muted-foreground">{concern.why}</p>
                    <p className="mt-2 text-xs">
                      <strong className="text-foreground">Possible contributing factors: </strong>
                      {(concern.factors?.length ? concern.factors : fallback.factors).join(", ")}
                    </p>
                  </div>
                ))}
              </div>

              {result.lifestyleFactors?.length ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  <strong className="text-foreground">Possible lifestyle factors: </strong>
                  {result.lifestyleFactors.join(", ")}
                </p>
              ) : null}
              {result.naturalFocus?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.naturalFocus.map((item) => (
                    <span key={item} className="rounded-full bg-muted px-3 py-1 text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}

              {hasPersistentConcern ? (
                <div className="mt-4 flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
                  <Stethoscope className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <p>
                    Some concerns look persistent, painful or worsening. Natural care is a gentle
                    starting point, not a substitute for medical care.{" "}
                    <Link to="/doctors" className="focus-ring font-semibold text-primary underline">
                      Talk to a dermatologist
                    </Link>
                    .
                  </p>
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/healing"
                  className="focus-ring inline-flex min-h-11 items-center rounded-full gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Open natural healing plan
                </Link>
                <Link
                  to="/chat"
                  className="focus-ring inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
                >
                  Ask Glow Bestie about this
                </Link>
              </div>
              {!session ? (
                <p className="mt-3 text-xs text-muted-foreground">
                  <Link to="/auth" search={{ redirect: undefined }} className="font-semibold text-primary">
                    Sign in
                  </Link>{" "}
                  to save this scan and track your skin score over time.
                </p>
              ) : null}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">What the scan looks for</p>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {[
                  "Pimples",
                  "Acne",
                  "Acne scars",
                  "Pigmentation",
                  "Dark circles",
                  "Oily skin",
                  "Dry skin",
                  "Combination skin",
                  "Redness",
                  "Large pores",
                  "Dull skin",
                  "Uneven skin tone",
                  "Tan",
                  "Dehydrated skin",
                ].map((item) => (
                  <li key={item} className="rounded-xl border border-border/70 px-3 py-1.5">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex gap-2">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" />
                Cosmetic wellness guidance only. For severe or persistent concerns, see a qualified
                dermatologist.
              </p>
            </div>
          )}
        </div>
      </div>

      {result ? (
        <section className="mt-8">
          <SectionTitle
            eyebrow="Natural-care options"
            title="Your natural-care plan for each detected concern"
            subtitle="Results vary between individuals. Educational estimate, not a guarantee of treatment or cure."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {enrichedConcerns.map(({ concern, fallback }) => (
              <RemedyCard key={concern.name} remedy={concernRemedyToRemedy(concern, fallback)} />
            ))}
          </div>
        </section>
      ) : null}

      {result?.therapyPlan ? (
        <section className="mt-8">
          <SectionTitle
            eyebrow="Daily routine"
            title="Kitchen-first routine built from your scan"
            subtitle={result.therapyPlan.timeline ?? "Follow this gently and consistently."}
          />
          <div className="grid gap-4 md:grid-cols-3">
            <PlanList title="Morning ritual" items={result.therapyPlan.morning ?? DEFAULT_ROUTINE.morning} />
            <PlanList title="Night ritual" items={result.therapyPlan.night ?? DEFAULT_ROUTINE.night} />
            <PlanList title="Weekly ritual" items={result.therapyPlan.weekly ?? DEFAULT_ROUTINE.weekly} />
          </div>

          {result.therapyPlan.remedies?.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {result.therapyPlan.remedies.map((item, index) => (
                <RemedyCard key={item.title} remedy={toRemedy(item, index)} />
              ))}
            </div>
          ) : null}

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <PlanList title="Eat for glow" items={result.therapyPlan.foods ?? DEFAULT_LIFESTYLE.foods} />
            <PlanList title="Gently reduce" items={result.therapyPlan.avoid ?? DEFAULT_LIFESTYLE.avoid} />
            <PlanList
              title="Face yoga & massage"
              items={result.therapyPlan.faceYoga ?? DEFAULT_LIFESTYLE.faceYoga}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            <span className="rounded-full bg-muted px-4 py-2">
              💧 {result.therapyPlan.waterLitres ?? DEFAULT_LIFESTYLE.waterLitres} L water daily
            </span>
            <span className="rounded-full bg-muted px-4 py-2">
              😴 {result.therapyPlan.sleepHours ?? DEFAULT_LIFESTYLE.sleepHours} h sleep
            </span>
          </div>

          {result.therapyPlan.affirmation ? (
            <p className="mt-5 glow-card p-5 font-display text-lg">
              “{result.therapyPlan.affirmation}”
            </p>
          ) : null}
        </section>
      ) : null}

      {result ? (
        <section className="mt-8">
          <SectionTitle
            eyebrow="What to expect"
            title="Expected improvement timeline"
            subtitle="Results vary between individuals. Educational estimate, not a guarantee of treatment or cure."
          />
          <TimelineStepper steps={timeline} />
          <div className="mt-4">
            <Link
              to="/progress"
              className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
            >
              Track my progress over time
            </Link>
          </div>
        </section>
      ) : null}

      {result && shot ? (
        <section className="mt-8" aria-labelledby="projection-heading">
          <SectionTitle
            eyebrow="See your possible progress"
            title="Illustrative AI Projection"
            subtitle="This is an illustrative estimate only — not a guaranteed result or medical evidence."
          />
          <div className="glow-card p-6">
            <h2 id="projection-heading" className="sr-only">
              Illustrative AI projection
            </h2>
            <button
              type="button"
              onClick={() => void requestProjection()}
              disabled={projectionBusy}
              aria-describedby="projection-disclaimer"
              className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {projectionBusy ? (
                <Loader2 aria-hidden className="size-4 animate-spin" />
              ) : (
                <Sparkles aria-hidden className="size-4" />
              )}
              {projectionBusy ? "Generating…" : projectionError ? "Retry projection" : "See Your Possible Progress"}
            </button>

            <div className="mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite" aria-busy={projectionBusy}>
              <figure className="m-0">
                <figcaption className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Your original photo (unchanged)
                </figcaption>
                <div
                  className="relative w-full overflow-hidden rounded-2xl bg-muted/40"
                  style={{ aspectRatio: projectionAspectRatio }}
                >
                  <img
                    src={shot}
                    alt="Your original scan selfie, saved unchanged"
                    onLoad={(event) => {
                      const { naturalWidth, naturalHeight } = event.currentTarget;
                      if (naturalWidth > 0 && naturalHeight > 0) {
                        setProjectionAspectRatio(naturalWidth / naturalHeight);
                      }
                    }}
                    className="absolute inset-0 size-full object-contain"
                  />
                </div>
              </figure>
              <figure className="m-0">
                <figcaption className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Illustrative AI Projection
                </figcaption>
                {projection ? (
                  <div
                    className="relative w-full overflow-hidden rounded-2xl bg-muted/40"
                    style={{ aspectRatio: projectionAspectRatio }}
                  >
                    <img
                      src={projection}
                      alt="Illustrative AI projection of possible skin appearance after consistent natural care — not a guaranteed result"
                      className="absolute inset-0 size-full object-contain"
                    />
                  </div>
                ) : (
                  <div
                    role={projectionError ? "alert" : undefined}
                    className="grid place-items-center rounded-2xl bg-muted/60 p-4 text-center text-sm text-muted-foreground"
                    style={{ aspectRatio: projectionAspectRatio }}
                  >
                    {projectionError ??
                      "Your projection will appear here after you request it."}
                  </div>
                )}
              </figure>
            </div>
            <p id="projection-disclaimer" className="mt-4 text-xs text-muted-foreground">
              Illustrative AI projection only — not a guaranteed result, not medical evidence, and no
              promise of a cure. Individual results vary. Your original photo is saved unchanged.
            </p>
          </div>
        </section>
      ) : null}

      {result ? (
        <section className="mt-8">
          <SectionTitle
            eyebrow="Stay consistent"
            title="Add to My Plan"
            subtitle="Pick a program length and we'll take you to your glow program."
          />
          <div className="glow-card flex flex-wrap items-center gap-3 p-6">
            <label htmlFor="program-select" className="text-sm font-semibold">
              Program length
            </label>
            <select
              id="program-select"
              value={selectedProgram}
              onChange={(event) => setSelectedProgram(event.target.value)}
              className="focus-ring min-h-11 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold"
            >
              {PROGRAM_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <Link
              to="/programs"
              search={{ program: selectedProgram } as never}
              className="focus-ring inline-flex min-h-11 items-center rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Add to My Plan
            </Link>
          </div>
        </section>
      ) : null}

      <Disclaimer />
    </GlowShell>
  );
}
