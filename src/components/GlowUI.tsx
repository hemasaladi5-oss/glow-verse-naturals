import { useEffect, useState } from "react";

/** Animated SVG progress ring. */
export function ProgressRing({
  value,
  size = 132,
  label,
  caption,
}: {
  value: number;
  size?: number;
  label?: string;
  caption?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className="stroke-primary transition-[stroke-dashoffset] duration-700 ease-out"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (clamped / 100) * circumference}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-2xl font-semibold">{label ?? `${Math.round(clamped)}%`}</p>
        {caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
      </div>
    </div>
  );
}

const CONFETTI_COLORS = [
  "bg-primary",
  "bg-secondary",
  "bg-accent",
  "bg-primary/70",
  "bg-secondary/70",
];

/** Lightweight CSS confetti burst; auto-clears after ~1.6s. */
export function Confetti({ trigger }: { trigger: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (trigger <= 0) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1600);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (!visible) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 40 }, (_, index) => (
        <span
          key={index}
          className={`absolute top-0 size-2 rounded-sm ${CONFETTI_COLORS[index % CONFETTI_COLORS.length]} animate-confetti`}
          style={{
            left: `${(index * 97) % 100}%`,
            animationDelay: `${(index % 10) * 60}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function StatTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="glow-card glow-lift p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-semibold text-gradient">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function Disclaimer({ children }: { children?: React.ReactNode }) {
  return (
    <p className="mt-6 rounded-2xl border border-border/70 bg-muted/50 p-4 text-xs text-muted-foreground">
      {children ??
        "GlowVerse gives educational, wellness-focused natural skincare guidance — it is not a medical diagnosis and does not replace advice from a qualified dermatologist or healthcare professional. Always patch-test new ingredients."}
    </p>
  );
}