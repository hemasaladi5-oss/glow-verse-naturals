import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Loader2, RefreshCcw, ScanFace, ShieldAlert } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Disclaimer } from "@/components/GlowUI";
import { RemedyCard } from "@/components/RemedyCard";
import { useSaveScan, useSession } from "@/lib/glow-db";
import type { Remedy } from "@/lib/glow-data";

export const Route = createFileRoute("/scan")({
  head: () => ({
    meta: [
      { title: "AI Face Scan — Visible Skin Concerns | GlowVerse" },
      {
        name: "description",
        content:
          "Scan your skin naturally: AI reads visible cosmetic concerns, skin type and a glow score, then suggests homemade Ayurvedic care.",
      },
      { property: "og:title", content: "GlowVerse AI Face Scan" },
      {
        property: "og:description",
        content: "Visible skin concern analysis with natural, homemade care suggestions.",
      },
    ],
  }),
  component: ScanPage,
});

type ScanResult = {
  skinType?: string;
  healthScore?: number;
  summary?: string;
  concerns?: { name: string; severity: string; areas: string[]; why: string }[];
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
  error?: string;
};

function toRemedy(
  item: NonNullable<NonNullable<ScanResult["therapyPlan"]>["remedies"]>[number],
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

function ScanPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shot, setShot] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const session = useSession();
  const saveScan = useSaveScan();

  useEffect(() => {
    if (!result || !session) return;
    saveScan.mutate({
      ...(result.skinType ? { skinType: result.skinType } : {}),
      ...(typeof result.healthScore === "number" ? { healthScore: result.healthScore } : {}),
      ...(result.summary ? { summary: result.summary } : {}),
      result,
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
        eyebrow="AI face scan"
        title="Scan My Skin Naturally"
        subtitle="Good daylight, no makeup, hair tied back. The scan reads visible cosmetic concerns only — never a medical diagnosis."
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
                onClick={startCamera}
                className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
              >
                <ScanFace className="size-4" /> {shot ? "Scan again" : "Scan My Skin Naturally"}
              </button>
            ) : (
              <button
                onClick={capture}
                className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)]"
              >
                <Camera className="size-4" /> Capture
              </button>
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">
              <RefreshCcw className="size-4" /> Upload a selfie
              <input type="file" accept="image/*" className="hidden" onChange={onUpload} />
            </label>
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Align your face inside the oval guide, then capture.
          </p>
          {error ? <p className="mt-3 text-center text-sm text-destructive">{error}</p> : null}
        </div>

        <div className="glow-card p-6">
          {busy ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" /> Reading your skin gently…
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

              <div className="mt-5 space-y-3">
                {result.concerns?.map((concern) => (
                  <div key={concern.name} className="rounded-2xl bg-muted/60 p-4 text-sm">
                    <p className="flex flex-wrap items-center gap-2 font-semibold">
                      {concern.name}
                      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">
                        {concern.severity}
                      </span>
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      Areas: {concern.areas?.join(", ") || "—"}
                    </p>
                    <p className="mt-1 text-muted-foreground">{concern.why}</p>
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

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/healing"
                  className="rounded-full gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Open natural healing plan
                </Link>
                <Link
                  to="/chat"
                  className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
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

      {result?.therapyPlan ? (
        <section className="mt-8">
          <SectionTitle
            eyebrow="Your natural therapy plan"
            title="Kitchen-first routine built from your scan"
            subtitle={result.therapyPlan.timeline ?? "Follow this gently and consistently."}
          />
          <div className="grid gap-4 md:grid-cols-3">
            <PlanList title="Morning ritual" items={result.therapyPlan.morning} />
            <PlanList title="Night ritual" items={result.therapyPlan.night} />
            <PlanList title="Weekly ritual" items={result.therapyPlan.weekly} />
          </div>

          {result.therapyPlan.remedies?.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {result.therapyPlan.remedies.map((item, index) => (
                <RemedyCard key={item.title} remedy={toRemedy(item, index)} />
              ))}
            </div>
          ) : null}

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <PlanList title="Eat for glow" items={result.therapyPlan.foods} />
            <PlanList title="Gently reduce" items={result.therapyPlan.avoid} />
            <PlanList title="Face yoga & massage" items={result.therapyPlan.faceYoga} />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            {result.therapyPlan.waterLitres ? (
              <span className="rounded-full bg-muted px-4 py-2">
                💧 {result.therapyPlan.waterLitres} L water daily
              </span>
            ) : null}
            {result.therapyPlan.sleepHours ? (
              <span className="rounded-full bg-muted px-4 py-2">
                😴 {result.therapyPlan.sleepHours} h sleep
              </span>
            ) : null}
            <Link
              to="/programs"
              className="rounded-full gradient-primary px-4 py-2 font-semibold text-primary-foreground"
            >
              Start a glow program
            </Link>
          </div>

          {result.therapyPlan.affirmation ? (
            <p className="mt-5 glow-card p-5 font-display text-lg">
              “{result.therapyPlan.affirmation}”
            </p>
          ) : null}
        </section>
      ) : null}

      <Disclaimer />
    </GlowShell>
  );
}