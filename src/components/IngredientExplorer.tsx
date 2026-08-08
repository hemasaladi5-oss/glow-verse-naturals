import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { remedies } from "@/lib/glow-data";
import { ingredients, type Ingredient } from "@/lib/glow-extra";
import { ingredientDetails } from "@/lib/ingredient-extra";
import { imageForIngredient } from "@/lib/ingredient-images";

function IngredientArt({ item, image, size = "size-16" }: { item?: Ingredient | undefined; image?: string | undefined; size?: string | undefined }) {
  if (image) {
    return (
      <img
        src={image}
        alt={item?.name ?? "Ingredient"}
        loading="lazy"
        className={`${size} rounded-full object-cover shadow-[var(--shadow-soft)]`}
      />
    );
  }
  return (
    <span
      className={`relative grid ${size} place-items-center overflow-hidden rounded-full bg-gradient-to-br ${item?.tint ?? "from-primary/25 to-secondary/25"}`}
    >
      <span aria-hidden className="absolute inset-0 animate-pulse bg-white/25" />
      <span className="animate-float relative text-2xl">{item?.emoji ?? "🌿"}</span>
    </span>
  );
}

/** Shared ingredient detail popup, reusable from the explorer grid and remedy ingredient chips. */
export function IngredientDialog({
  open,
  onOpenChange,
  name,
  slug,
  known,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  slug?: string | undefined;
  known?: Ingredient | undefined;
}) {
  const detail = slug ? ingredientDetails[slug] : undefined;
  const image = slug ? imageForIngredient(name) : undefined;
  const linked = slug
    ? remedies.filter((remedy) =>
        remedy.ingredients.some((ing) => ing.toLowerCase().includes(name.split(" ")[0]!.toLowerCase())),
      )
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <IngredientArt item={known} image={image} size="size-14" />
            <div>
              <DialogTitle className="font-display text-xl">{name}</DialogTitle>
              <DialogDescription className="text-xs">
                {detail?.botanical} · {detail?.local}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 text-sm">
          <p className="text-muted-foreground">{detail?.description}</p>

          {(known?.benefits ?? detail?.benefits) ? (
            <div>
              <p className="font-semibold">Skin benefits</p>
              <ul className="mt-1 list-inside list-disc text-muted-foreground">
                {(known?.benefits ?? detail?.benefits ?? []).map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-muted/60 p-3">
              <p className="text-xs font-semibold">Best skin type</p>
              <p className="mt-1 text-xs text-muted-foreground">{known?.bestFor ?? detail?.skinTypes}</p>
            </div>
            <div className="rounded-2xl bg-muted/60 p-3">
              <p className="text-xs font-semibold">How to identify it</p>
              <p className="mt-1 text-xs text-muted-foreground">{detail?.identify}</p>
            </div>
          </div>

          {(known?.uses ?? detail?.bestUses) ? (
            <div>
              <p className="font-semibold">Best uses</p>
              <ul className="mt-1 list-inside list-disc text-muted-foreground">
                {(known?.uses ?? detail?.bestUses ?? []).map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <p className="font-semibold">How to prepare</p>
            <p className="mt-1 text-muted-foreground">{known?.preparation ?? detail?.howToPrepare}</p>
          </div>

          {detail?.howToUse ? (
            <div>
              <p className="font-semibold">How to use</p>
              <p className="mt-1 text-muted-foreground">{detail.howToUse}</p>
            </div>
          ) : null}

          {known?.recipes?.length || linked.length ? (
            <div>
              <p className="font-semibold">Homemade recipes</p>
              <div className="mt-2 space-y-2">
                {known?.recipes.map((recipe) => (
                  <div key={recipe.title} className="rounded-2xl border border-border/70 p-3">
                    <p className="text-sm font-semibold">{recipe.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{recipe.steps}</p>
                  </div>
                ))}
                {linked.slice(0, 2).map((remedy) => (
                  <div key={remedy.id} className="rounded-2xl border border-border/70 p-3">
                    <p className="text-sm font-semibold">{remedy.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{remedy.preparation}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <p className="font-semibold">Storage tips</p>
            <p className="mt-1 text-muted-foreground">{known?.storage ?? detail?.storage}</p>
          </div>

          {detail?.alternatives ? (
            <div>
              <p className="font-semibold">Natural alternatives</p>
              <p className="mt-1 text-muted-foreground">{detail.alternatives}</p>
            </div>
          ) : null}

          <p className="rounded-2xl bg-muted/50 p-3 text-xs text-muted-foreground">
            {detail?.safety ??
              "Always patch-test behind the ear for 24 hours. This is cosmetic wellness guidance, not a medical diagnosis — see a dermatologist for severe or persistent concerns."}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function IngredientGrid() {
  const [open, setOpen] = useState<Ingredient | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ingredients.map((item) => {
          const image = imageForIngredient(item.name);
          return (
            <button
              key={item.id}
              onClick={() => setOpen(item)}
              className="glow-card glow-lift flex items-center gap-4 p-5 text-left"
            >
              <IngredientArt item={item} image={image} />
              <span className="min-w-0">
                <span className="block font-display text-lg">{item.name}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {ingredientDetails[item.id]?.local ?? item.bestFor}
                </span>
                <span className="mt-1 block text-xs text-primary">Tap for full guide →</span>
              </span>
            </button>
          );
        })}
      </div>

      <IngredientDialog
        open={Boolean(open)}
        onOpenChange={(next) => !next && setOpen(null)}
        name={open?.name ?? ""}
        slug={open?.id}
        known={open ?? undefined}
      />
    </>
  );
}
