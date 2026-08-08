import { Clock, Droplets, Leaf, Sparkles } from "lucide-react";

import { IngredientChip } from "@/components/IngredientChip";
import type { Remedy } from "@/lib/glow-data";
import { ingredients } from "@/lib/glow-extra";
import { imageForIngredient } from "@/lib/ingredient-images";

function difficultyFor(remedy: Remedy) {
  const count = remedy.ingredients.length;
  if (count <= 2) return "Easy";
  return count <= 4 ? "Medium" : "Involved";
}

function tintFor(name: string) {
  const match = ingredients.find((item) =>
    name.toLowerCase().includes(item.name.split(" ")[0]!.toLowerCase()),
  );
  return match ?? null;
}

/** Premium remedy card with animated ingredient chips and a preparation flow. */
export function RemedyCard({ remedy, timeline }: { remedy: Remedy; timeline?: string }) {
  return (
    <article className="glow-card glow-lift group overflow-hidden p-0">
      <div className="relative flex items-center gap-3 gradient-glow px-5 py-4">
        <div className="flex -space-x-2">
          {remedy.ingredients.slice(0, 4).map((name, index) => {
            const match = tintFor(name);
            const image = imageForIngredient(name);
            return (
              <span
                key={name}
                style={{ animationDelay: `${index * 220}ms` }}
                className={`animate-float grid size-10 place-items-center overflow-hidden rounded-full border border-white/50 bg-gradient-to-br text-lg shadow-[var(--shadow-soft)] ${
                  match?.tint ?? "from-primary/25 to-secondary/25"
                }`}
              >
                {image ? (
                  <img src={image} alt={match?.name ?? name} loading="lazy" className="size-full object-cover" />
                ) : (
                  match?.emoji ?? "🌿"
                )}
              </span>
            );
          })}
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-lg">{remedy.title}</p>
          <p className="text-xs text-muted-foreground">{remedy.category}</p>
        </div>
      </div>

      <div className="space-y-3 p-5 text-sm">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1">
            <Clock className="size-3" /> {remedy.time}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1">
            <Sparkles className="size-3" /> {difficultyFor(remedy)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1">
            <Droplets className="size-3" /> {remedy.skinTypes.join(", ")}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {remedy.ingredients.map((item) => (
            <IngredientChip key={item} label={item} />
          ))}
        </div>

        <ol className="space-y-2">
          {[
            { label: "Prepare", value: remedy.preparation },
            { label: "Apply", value: remedy.application },
            { label: "How often", value: remedy.frequency },
          ].map((step, index) => (
            <li key={step.label} className="flex gap-3">
              <span
                style={{ animationDelay: `${index * 160}ms` }}
                className="animate-pop mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-secondary/25 text-xs font-semibold"
              >
                {index + 1}
              </span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">{step.label}: </strong>
                {step.value}
              </span>
            </li>
          ))}
        </ol>

        <p className="flex gap-2 text-xs text-muted-foreground">
          <Leaf className="mt-0.5 size-3.5 shrink-0 text-primary" />
          {remedy.benefits}
          {timeline ? ` · Expected improvement: ${timeline}` : ""}
        </p>
        <p className="text-xs text-muted-foreground">
          Patch-test behind the ear for 24 hours before first use.
        </p>
      </div>
    </article>
  );
}