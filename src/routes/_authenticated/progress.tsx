import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { Confetti, Disclaimer, ProgressRing, StatTile } from "@/components/GlowUI";
import { GlowBar, GlowPopup } from "@/components/GlowMotion";
import {
  useHabitLogs,
  useProfile,
  usePrefixedCompletions,
  useScans,
  useStreaks,
} from "@/lib/glow-db";
import { badgeFor, badges, streakKinds } from "@/lib/glow-extra";
import { todayKey } from "@/lib/wellness";

export const Route = createFileRoute("/_authenticated/progress")({
  head: () => ({
    meta: [
      { title: "My Glow Progress — Streaks, Charts & Before/After | GlowVerse" },
      {
        name: "description",
        content:
          "Track your natural skincare journey: weekly calendar, monthly habit chart, skin score graph, streaks, challenge history and a before-and-after scan gallery.",
      },
      { property: "og:title", content: "GlowVerse Progress Tracker" },
      {
        property: "og:description",
        content: "Weekly and monthly progress, skin score trend, streaks and achievement badges.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressPage,
});

function lastDays(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(Date.now() - (count - 1 - index) * 86_400_000);
    return todayKey(date);
  });
}

function ScoreGraph({ points }: { points: { date: string; score: number }[] }) {
  if (points.length < 2) {
    return (
      <p className="text-sm text-muted-foreground">
        Take at least two face scans to see your skin score trend.
      </p>
    );
  }

  const width = 320;
  const height = 120;
  const step = width / (points.length - 1);
  const path = points
    .map((point, index) => {
      const x = index * step;
      const y = height - (Math.max(0, Math.min(100, point.score)) / 100) * height;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-3 w-full" role="img" aria-label="Skin score trend">
      <path d={path} fill="none" className="stroke-primary" strokeWidth={3} strokeLinecap="round" />
      {points.map((point, index) => (
        <circle
          key={`${point.date}-${index}`}
          cx={index * step}
          cy={height - (Math.max(0, Math.min(100, point.score)) / 100) * height}
          r={4}
          className="fill-primary"
        />
      ))}
    </svg>
  );
}

function ProgressPage() {
  const profile = useProfile();
  const scans = useScans(30);
  const streaks = useStreaks();
  const habits = useHabitLogs(30);
  const programTasks = usePrefixedCompletions("prog:");
  const yogaTasks = usePrefixedCompletions("fy:");
  const [burst, setBurst] = useState(0);
  const [popup, setPopup] = useState<string | null>(null);

  const points = profile.data?.glow_points ?? 0;
  const badge = badgeFor(points);
  const nextBadge = badges.find((item) => item.points > points) ?? null;

  const week = lastDays(7);
  const month = lastDays(30);
  const completionDates = new Set([
    ...(programTasks.data ?? []).map((row) => row.day_date),
    ...(yogaTasks.data ?? []).map((row) => row.day_date),
  ]);

  const waterByDate = new Map(
    (habits.data ?? []).filter((row) => row.kind === "water").map((row) => [row.log_date, row.value]),
  );

  const scoreHistory = [...(scans.data ?? [])]
    .reverse()
    .filter((scan) => typeof scan.health_score === "number")
    .map((scan) => ({ date: scan.created_at.slice(0, 10), score: scan.health_score! }));

  const first = scoreHistory[0];
  const latest = scoreHistory[scoreHistory.length - 1];
  const delta = first && latest ? latest.score - first.score : 0;

  const history = [...(programTasks.data ?? []), ...(yogaTasks.data ?? [])]
    .sort((a, b) => (a.day_date < b.day_date ? 1 : -1))
    .slice(0, 12);

  return (
    <GlowShell>
      <Confetti trigger={burst} />
      <GlowPopup open={Boolean(popup)} emoji="🏆" title={popup ?? ""} onClose={() => setPopup(null)} />

      <SectionTitle
        eyebrow="Progress tracker"
        title="Your glow, measured gently"
        subtitle="Every check-in, scan and challenge you complete lives here."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Glow points" value={points} hint={badge ? `${badge.emoji} ${badge.tier}` : "Start earning"} />
        <StatTile label="Scans saved" value={scans.data?.length ?? 0} hint="Face scan history" />
        <StatTile
          label="Skin score change"
          value={`${delta > 0 ? "+" : ""}${delta}`}
          hint={latest ? `Latest ${latest.score}/100` : "No scans yet"}
        />
        <StatTile
          label="Active days"
          value={completionDates.size}
          hint="Days with a completed challenge"
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="glow-card p-6">
          <p className="font-display text-lg">This week</p>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs">
            {week.map((date) => {
              const active = completionDates.has(date);
              return (
                <div key={date}>
                  <div
                    className={`grid aspect-square place-items-center rounded-2xl font-semibold transition-transform duration-300 hover:scale-105 ${
                      active ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {active ? "✓" : "·"}
                  </div>
                  <p className="mt-1 text-muted-foreground">{date.slice(8)}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glow-card p-6">
          <p className="font-display text-lg">Skin score trend</p>
          <ScoreGraph points={scoreHistory} />
        </div>

        <div className="glow-card p-6">
          <p className="font-display text-lg">Last 30 days</p>
          <div className="mt-4 flex h-28 items-end gap-1">
            {month.map((date) => {
              const litres = waterByDate.get(date) ?? 0;
              const active = completionDates.has(date);
              const height = Math.max(6, Math.min(100, (litres / 3) * 100));
              return (
                <div
                  key={date}
                  title={`${date}: ${litres} L${active ? " · challenge done" : ""}`}
                  className={`flex-1 rounded-t-md transition-all duration-500 ${
                    active ? "bg-primary" : "bg-muted"
                  }`}
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Bar height = water logged · highlighted = challenge completed
          </p>
        </div>

        <div className="glow-card p-6">
          <p className="font-display text-lg">Streaks</p>
          <div className="mt-4 space-y-3 text-sm">
            {streakKinds.map((kind) => {
              const row = streaks.data?.find((item) => item.kind === kind.kind);
              return (
                <div key={kind.kind}>
                  <div className="flex items-center justify-between">
                    <span>
                      {kind.emoji} {kind.label}
                    </span>
                    <span className="font-semibold">🔥 {row?.current_count ?? 0}</span>
                  </div>
                  <GlowBar value={Math.min(100, ((row?.current_count ?? 0) / 30) * 100)} className="mt-1.5" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="glow-card p-6">
          <p className="font-display text-lg">Achievements</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {badges.map((item) => {
              const earned = points >= item.points;
              return (
                <button
                  key={item.tier}
                  onClick={() => {
                    if (!earned) return;
                    setBurst((value) => value + 1);
                    setPopup(`${item.emoji} ${item.tier} badge — ${item.note}`);
                  }}
                  className={`rounded-2xl border p-4 text-center text-xs transition-transform hover:scale-105 ${
                    earned ? "border-primary/60 bg-primary/10" : "border-border/70 opacity-60"
                  }`}
                >
                  <span className="block text-2xl">{item.emoji}</span>
                  <span className="mt-1 block font-semibold">{item.tier}</span>
                  <span className="block text-muted-foreground">{item.points} pts</span>
                </button>
              );
            })}
          </div>
          {nextBadge ? (
            <div className="mt-4">
              <p className="text-xs text-muted-foreground">
                {nextBadge.points - points} points to {nextBadge.tier}
              </p>
              <GlowBar value={(points / nextBadge.points) * 100} className="mt-1.5" />
            </div>
          ) : null}
        </div>

        <div className="glow-card p-6">
          <p className="font-display text-lg">Completed challenge history</p>
          {history.length ? (
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {history.map((row) => (
                <li key={`${row.task_key}-${row.day_date}`} className="flex justify-between gap-3">
                  <span className="truncate">
                    {row.task_key.startsWith("prog:")
                      ? `Program ${row.task_key.replace("prog:", "").replace(":", " · ")}`
                      : `Face yoga · ${row.task_key.split(":").pop()}`}
                  </span>
                  <span className="shrink-0">{row.day_date}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Complete a program day or a face yoga session to start your history.
            </p>
          )}
        </div>
      </div>

      <div className="glow-card mt-5 p-6">
        <p className="font-display text-lg">Before &amp; after gallery</p>
        <p className="text-sm text-muted-foreground">Your saved face scans, oldest to newest.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...(scans.data ?? [])].reverse().map((scan) => (
            <figure key={scan.id} className="rounded-2xl border border-border/70 p-3 text-center">
              {scan.image_url ? (
                <img
                  src={scan.image_url}
                  alt={`Face scan from ${scan.created_at.slice(0, 10)}`}
                  loading="lazy"
                  className="aspect-square w-full rounded-xl object-cover"
                />
              ) : (
                <div className="grid aspect-square w-full place-items-center rounded-xl gradient-glow">
                  <ProgressRing value={scan.health_score ?? 0} size={88} caption="score" />
                </div>
              )}
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {scan.created_at.slice(0, 10)} · {scan.skin_type ?? "—"} · {scan.health_score ?? "—"}/100
              </figcaption>
            </figure>
          ))}
          {!scans.data?.length ? (
            <p className="text-sm text-muted-foreground">No scans saved yet.</p>
          ) : null}
        </div>
      </div>

      <Disclaimer />
    </GlowShell>
  );
}