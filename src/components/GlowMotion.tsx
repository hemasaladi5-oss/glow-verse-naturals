import { Check } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { motivationLines } from "@/lib/ingredient-extra";

/** Animated challenge checkbox with a springy green tick. */
export function ChallengeCheck({
  checked,
  disabled,
  onToggle,
  title,
  detail,
}: {
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
  title: string;
  detail?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={checked}
      className={`group flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 disabled:opacity-50 ${
        checked
          ? "border-emerald-400/70 bg-emerald-400/10"
          : "border-border/70 bg-muted/40 hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)]"
      }`}
    >
      <span
        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 transition-all duration-300 ${
          checked
            ? "scale-110 border-emerald-500 bg-emerald-500 text-white"
            : "border-border text-transparent group-hover:border-primary"
        }`}
      >
        <Check className={`size-4 transition-transform duration-300 ${checked ? "scale-100" : "scale-0"}`} />
      </span>
      <span className="min-w-0">
        <span className={`block text-sm font-semibold ${checked ? "line-through opacity-70" : ""}`}>
          {title}
        </span>
        {detail ? <span className="mt-0.5 block text-xs text-muted-foreground">{detail}</span> : null}
      </span>
    </button>
  );
}

/** Slim animated progress bar. */
export function FloatingPetals({ count = 10 }: { count?: number }) {
  const petals = ["🌸", "🌿", "✨", "🌷"];
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="animate-petal absolute text-lg opacity-40"
          style={{
            left: `${(index * 97) % 100}%`,
            animationDelay: `${index * 1.7}s`,
            animationDuration: `${14 + (index % 5) * 3}s`,
          }}
        >
          {petals[index % petals.length]}
        </span>
      ))}
    </div>
  );
}

/** Sparkle trail shown on hover for premium tappable surfaces. */
export function SparkleHover({ children }: { children: ReactNode }) {
  return (
    <span className="group/sparkle relative inline-block">
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-2 text-sm opacity-0 transition-all duration-300 group-hover/sparkle:-translate-y-1 group-hover/sparkle:opacity-100"
      >
        ✨
      </span>
    </span>
  );
}

/** Slim animated progress bar. */
export function GlowBar({ value, className = "" }: { value: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-muted ${className}`}>
      <div
        className="h-full rounded-full gradient-primary transition-[width] duration-700 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

/** Centre-screen celebration / achievement popup. */
export function GlowPopup({
  open,
  title,
  message,
  emoji = "🎉",
  onClose,
}: {
  open: boolean;
  title: string;
  message?: string | undefined;
  emoji?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div className="glow-card animate-pop pointer-events-auto flex max-w-sm items-start gap-3 p-4 shadow-[var(--shadow-float)]">
        <span className="animate-float text-2xl">{emoji}</span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{title}</p>
          {message ? <p className="mt-0.5 text-xs text-muted-foreground">{message}</p> : null}
        </div>
        <button onClick={onClose} aria-label="Dismiss" className="ml-2 text-xs text-muted-foreground">
          ✕
        </button>
      </div>
    </div>
  );
}

/** Time-aware motivational nudge, shown once per session per part of day. */
export function MotivationNudge() {
  const [line, setLine] = useState<string | null>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    const slot = hour < 12 ? "morning" : "evening";
    const key = `glowverse-nudge-${slot}-${new Date().toDateString()}`;
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
    const pool = motivationLines[slot];
    setLine(pool[Math.floor(Math.random() * pool.length)]!);
  }, []);

  return (
    <GlowPopup
      open={Boolean(line)}
      emoji={new Date().getHours() < 12 ? "🌞" : "🌙"}
      title={line ?? ""}
      message="Nature over chemicals — one gentle step at a time."
      onClose={() => setLine(null)}
    />
  );
}