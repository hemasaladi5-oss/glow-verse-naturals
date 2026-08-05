import { useState } from "react";

import type { FaceRegion, FaceYogaMediaSource } from "@/lib/face-yoga-workout";

/**
 * Animated demonstration surface. Today it renders a hand-built animated SVG
 * per facial region; when Lottie files or AI-generated instructional videos are
 * available, only the media descriptor on the exercise needs to change.
 */

type Marker = { cx: number; cy: number; delay: number };

const REGION_MARKERS: Record<FaceRegion, Marker[]> = {
  jaw: [
    { cx: 58, cy: 132, delay: 0 },
    { cx: 100, cy: 146, delay: 0.25 },
    { cx: 142, cy: 132, delay: 0.5 },
  ],
  chin: [
    { cx: 100, cy: 152, delay: 0 },
    { cx: 100, cy: 168, delay: 0.3 },
  ],
  eyes: [
    { cx: 74, cy: 88, delay: 0 },
    { cx: 126, cy: 88, delay: 0.3 },
  ],
  cheeks: [
    { cx: 64, cy: 106, delay: 0 },
    { cx: 136, cy: 106, delay: 0.3 },
  ],
  smile: [
    { cx: 80, cy: 124, delay: 0 },
    { cx: 120, cy: 124, delay: 0.3 },
  ],
  forehead: [
    { cx: 78, cy: 58, delay: 0 },
    { cx: 100, cy: 52, delay: 0.2 },
    { cx: 122, cy: 58, delay: 0.4 },
  ],
  neck: [
    { cx: 84, cy: 176, delay: 0 },
    { cx: 116, cy: 176, delay: 0.3 },
  ],
  lymph: [
    { cx: 60, cy: 120, delay: 0 },
    { cx: 140, cy: 120, delay: 0.2 },
    { cx: 100, cy: 172, delay: 0.4 },
  ],
  full: [
    { cx: 74, cy: 88, delay: 0 },
    { cx: 126, cy: 88, delay: 0.2 },
    { cx: 64, cy: 112, delay: 0.4 },
    { cx: 136, cy: 112, delay: 0.6 },
    { cx: 100, cy: 148, delay: 0.8 },
  ],
};

function AnimatedFace({
  region,
  active,
  emoji,
}: {
  region: FaceRegion;
  active: boolean;
  emoji: string;
}) {
  const markers = REGION_MARKERS[region];

  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-[280px] place-items-center rounded-[2rem] gradient-glow">
      <span
        aria-hidden
        className={`absolute inset-6 rounded-full border border-primary/25 ${active ? "animate-ping" : ""}`}
      />
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Animated demonstration for the ${region} area`}
        className="relative size-full p-4"
      >
        <ellipse
          cx="100"
          cy="102"
          rx="52"
          ry="66"
          fill="currentColor"
          className="text-primary/10"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M86 176 h28 v10 h-28 z" fill="currentColor" className="text-primary/10" />
        <ellipse cx="80" cy="90" rx="8" ry="5" fill="currentColor" className="text-foreground/50" />
        <ellipse cx="120" cy="90" rx="8" ry="5" fill="currentColor" className="text-foreground/50" />
        <path
          d="M70 74 q10 -8 20 -2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-foreground/40"
        />
        <path
          d="M110 72 q10 -6 20 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-foreground/40"
        />
        <path
          d="M88 128 q12 10 24 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-foreground/40"
        />
        {markers.map((marker) => (
          <g key={`${marker.cx}-${marker.cy}`}>
            <circle
              cx={marker.cx}
              cy={marker.cy}
              r="11"
              fill="currentColor"
              className={`text-primary/30 ${active ? "animate-pulse-soft" : ""}`}
              style={{ animationDelay: `${marker.delay}s` }}
            />
            <circle
              cx={marker.cx}
              cy={marker.cy}
              r="4"
              fill="currentColor"
              className={`text-primary ${active ? "animate-fy-tap" : ""}`}
              style={{ animationDelay: `${marker.delay}s` }}
            />
          </g>
        ))}
      </svg>
      <span
        aria-hidden
        className={`absolute bottom-3 right-4 text-2xl ${active ? "animate-float" : "opacity-70"}`}
      >
        {emoji}
      </span>
    </div>
  );
}

export function FaceYogaMedia({
  media,
  region,
  emoji,
  active,
}: {
  media: FaceYogaMediaSource;
  region: FaceRegion;
  emoji: string;
  active: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (media.kind === "video" && !failed) {
    return (
      <video
        src={media.src}
        poster={media.poster}
        muted
        loop
        playsInline
        autoPlay={active}
        onError={() => setFailed(true)}
        className="mx-auto aspect-square w-full max-w-[280px] rounded-[2rem] object-cover"
      />
    );
  }

  if (media.kind === "lottie" && !failed) {
    return (
      <iframe
        src={media.src}
        title="Face yoga animation"
        onError={() => setFailed(true)}
        className="mx-auto aspect-square w-full max-w-[280px] rounded-[2rem] border-0"
      />
    );
  }

  return <AnimatedFace region={region} active={active} emoji={emoji} />;
}
