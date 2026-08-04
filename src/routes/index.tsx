import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Bot,
  CalendarHeart,
  Droplets,
  Flame,
  Flower2,
  Leaf,
  Salad,
  ScanFace,
  Search,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

import hero from "@/assets/hero-natural.jpg";
import { DailyReward } from "@/components/DailyReward";
import { FloatingPetals, MotivationNudge } from "@/components/GlowMotion";
import { GlowShell, SectionTitle } from "@/components/GlowShell";
import {
  challenges,
  checklistItems,
  dailyTips,
  pickForToday,
  quotes,
  remedies,
  seasonalTips,
  trendingHacks,
} from "@/lib/glow-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GlowVerse — Natural Glow Dashboard & AI Skin Scan" },
      {
        name: "description",
        content:
          "Your daily natural glow dashboard: skin glow score, homemade remedies, Ayurvedic routines, glow challenges and an AI beauty friend.",
      },
      { property: "og:title", content: "GlowVerse — Nature's Beauty Revolution" },
      {
        property: "og:description",
        content: "AI skin analysis plus Ayurvedic, homemade skincare made for Gen Z.",
      },
    ],
  }),
  component: Dashboard,
});

const quickLinks = [
  { to: "/scan", label: "AI Face Scan", icon: ScanFace, note: "Analyse visible concerns" },
  { to: "/healing", label: "Natural Healing", icon: Leaf, note: "Homemade plans" },
  { to: "/ayurveda", label: "Ayurveda Hub", icon: Flower2, note: "Herbs & rituals" },
  { to: "/nutrition", label: "Glow From Within", icon: Salad, note: "Food & hydration" },
  { to: "/programs", label: "Glow Programs", icon: CalendarHeart, note: "7 / 14 / 30 days" },
  { to: "/chat", label: "AI Beauty Friend", icon: Bot, note: "Ask anything" },
] as const;

function Dashboard() {
  const [query, setQuery] = useState("");
  const [done, setDone] = useState<string[]>([]);
  const [water, setWater] = useState(4);

  const tips = useMemo(() => [pickForToday(dailyTips), pickForToday(dailyTips, 3)], []);
  const quote = useMemo(() => pickForToday(quotes), []);
  const challenge = useMemo(() => pickForToday(challenges), []);
  const season = useMemo(() => pickForToday(seasonalTips), []);
  const glowScore = 72 + (done.length * 4);

  const results = query.trim()
    ? remedies.filter((remedy) =>
        `${remedy.title} ${remedy.concerns.join(" ")} ${remedy.ingredients.join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
    : [];

  return (
    <GlowShell>
      <FloatingPetals />
      <MotivationNudge />
      <section className="glow-card overflow-hidden">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Nature over chemicals
            </p>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Hey gorgeous — your <span className="text-gradient">glow ritual</span> is ready 🌸
            </h1>
            <p className="mt-3 text-muted-foreground">
              Kitchen-fresh remedies, Ayurvedic wisdom and gentle habits that make your skin glow
              without a single harsh chemical.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/scan"
                className="inline-flex items-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)] transition-transform hover:scale-[1.03]"
              >
                <ScanFace className="size-4" /> Scan My Skin Naturally
              </Link>
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                <Bot className="size-4" /> Ask Glow Bestie
              </Link>
            </div>

            <label className="mt-6 flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2.5">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search remedies, e.g. dark circles, turmeric…"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
            {results.length > 0 ? (
              <ul className="mt-3 space-y-1 text-sm">
                {results.slice(0, 4).map((remedy) => (
                  <li key={remedy.id}>
                    <Link to="/hacks" className="text-primary hover:underline">
                      {remedy.title}
                    </Link>{" "}
                    <span className="text-muted-foreground">· {remedy.concerns[0]}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="relative min-h-56">
            <img
              src={hero}
              alt="Aloe vera, turmeric, rose petals and cucumber arranged on cream silk"
              width={1600}
              height={1104}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <DailyReward />

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glow-card glow-lift p-5">
          <p className="text-sm text-muted-foreground">Daily Skin Glow Score</p>
          <p className="mt-1 text-4xl font-semibold text-gradient">{Math.min(glowScore, 100)}</p>
          <div className="mt-3 h-2 rounded-full bg-muted">
            <div
              className="h-2 rounded-full gradient-primary"
              style={{ width: `${Math.min(glowScore, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Tick your checklist to raise it.</p>
        </div>
        <div className="glow-card glow-lift p-5">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Flame className="size-4 text-primary" /> Streak
          </p>
          <p className="mt-1 text-4xl font-semibold">12 days</p>
          <p className="mt-2 text-xs text-muted-foreground">Longest natural-care streak yet ✨</p>
        </div>
        <div className="glow-card glow-lift p-5">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Droplets className="size-4 text-primary" /> Hydration
          </p>
          <p className="mt-1 text-4xl font-semibold">{(water * 0.25).toFixed(2)} L</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {Array.from({ length: 12 }, (_, index) => (
              <button
                key={index}
                aria-label={`Set ${index + 1} glasses`}
                onClick={() => setWater(index + 1)}
                className={`size-4 rounded-full transition-colors ${
                  index < water ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="glow-card glow-lift p-5">
          <p className="text-sm text-muted-foreground">Glow quote of the day</p>
          <p className="mt-2 font-display text-lg leading-snug">“{quote}”</p>
        </div>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glow-card p-5 lg:col-span-2">
          <SectionTitle eyebrow="Today" title="Your 2 natural glow tips" />
          <ul className="space-y-3">
            {tips.map((tip) => (
              <li key={tip} className="flex gap-3 rounded-2xl bg-muted/60 p-4 text-sm">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                {tip}
              </li>
            ))}
          </ul>

          <h3 className="mt-6 text-lg font-semibold">Trending homemade hacks</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {trendingHacks.map((hack) => (
              <li key={hack} className="rounded-2xl border border-border/70 p-3 text-sm">
                {hack}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="glow-card p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Glow challenge of the day
            </p>
            <p className="mt-2 text-sm">{challenge}</p>
          </div>
          <div className="glow-card p-5">
            <p className="text-sm font-semibold">Daily skincare checklist</p>
            <ul className="mt-3 space-y-2 text-sm">
              {checklistItems.map((item) => {
                const active = done.includes(item);
                return (
                  <li key={item}>
                    <button
                      onClick={() =>
                        setDone((prev) =>
                          prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
                        )
                      }
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-muted"
                    >
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                          active
                            ? "border-transparent gradient-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {active ? "✓" : ""}
                      </span>
                      <span className={active ? "text-muted-foreground line-through" : ""}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="glow-card p-5">
            <p className="text-sm font-semibold">Seasonal care · {season.season}</p>
            <p className="mt-2 text-sm text-muted-foreground">{season.tip}</p>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <SectionTitle eyebrow="Weekly banner" title="14-Day Clear Skin Challenge starts today" />
        <Link
          to="/programs"
          className="glow-card glow-lift block gradient-glow p-6 text-foreground"
        >
          <p className="font-display text-2xl">Neem, clay and clean plates for 14 days.</p>
          <p className="mt-2 text-sm">Tap to open your day-by-day plan →</p>
        </Link>
      </section>

      <section className="mt-6">
        <SectionTitle title="Jump back in" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map(({ to, label, icon: Icon, note }) => (
            <Link key={to} to={to} className="glow-card glow-lift flex items-center gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-muted">
                <Icon className="size-5 text-primary" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold">{label}</span>
                <span className="block truncate text-sm text-muted-foreground">{note}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </GlowShell>
  );
}
