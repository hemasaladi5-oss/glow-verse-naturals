import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { pickForToday, remedies } from "@/lib/glow-data";

export const Route = createFileRoute("/hacks")({
  head: () => ({
    meta: [
      { title: "Beauty Hacks Library — DIY Packs, Scrubs & Toners | GlowVerse" },
      {
        name: "description",
        content:
          "Searchable DIY library: face packs, scrubs, cleansers, toners, lip, hair, nail and body care with measurements and frequency.",
      },
      { property: "og:title", content: "GlowVerse Beauty Hacks Library" },
      {
        property: "og:description",
        content: "Homemade DIY skincare recipes for every concern and season.",
      },
    ],
  }),
  component: HacksPage,
});

const categories = ["All", "Face Pack", "Scrub", "Cleanser", "Toner", "Lip", "Hair", "Nail", "Body"];

function HacksPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const todays = useMemo(() => [pickForToday(remedies), pickForToday(remedies, 5)], []);

  const filtered = remedies.filter((remedy) => {
    const matchesCategory = category === "All" || remedy.category === category;
    const haystack = `${remedy.title} ${remedy.concerns.join(" ")} ${remedy.ingredients.join(" ")}`;
    return matchesCategory && haystack.toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Beauty hacks library"
        title="Two fresh hacks daily, hundreds of ways to glow"
        subtitle="College mornings, festival glow, summer sweat, winter dryness — there's a homemade fix for it."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {todays.map((remedy) => (
          <div key={remedy.id} className="glow-card gradient-glow p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">Today's hack</p>
            <p className="mt-2 font-display text-xl">{remedy.title}</p>
            <p className="mt-1 text-sm">{remedy.benefits}</p>
          </div>
        ))}
      </div>

      <div className="glow-card mb-6 p-4">
        <label className="flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2.5">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by concern or ingredient…"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors ${
                category === item
                  ? "gradient-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((remedy) => (
          <article key={remedy.id} className="glow-card glow-lift p-5 text-sm">
            <p className="text-xs uppercase tracking-widest text-primary">{remedy.category}</p>
            <h3 className="mt-1 text-lg font-semibold">{remedy.title}</h3>
            <p className="mt-2 text-muted-foreground">
              <strong className="text-foreground">Ingredients: </strong>
              {remedy.ingredients.join(", ")}
            </p>
            <p className="mt-1 text-muted-foreground">
              <strong className="text-foreground">Prep: </strong>
              {remedy.preparation}
            </p>
            <p className="mt-1 text-muted-foreground">
              <strong className="text-foreground">Apply: </strong>
              {remedy.application}
            </p>
            <p className="mt-1 text-muted-foreground">
              <strong className="text-foreground">Frequency: </strong>
              {remedy.frequency}
            </p>
            <p className="mt-1 text-muted-foreground">
              <strong className="text-foreground">Benefits: </strong>
              {remedy.benefits}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {remedy.skinTypes.map((type) => (
                <span key={type} className="rounded-full bg-muted px-3 py-1 text-xs">
                  {type}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Visible results: {remedy.time} · always patch-test first
            </p>
          </article>
        ))}
        {filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hack matched — try “acne”, “aloe” or “dark circles”.
          </p>
        ) : null}
      </div>
    </GlowShell>
  );
}