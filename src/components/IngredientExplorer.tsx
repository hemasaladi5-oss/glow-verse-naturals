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

function IngredientArt({ item, size = "size-16" }: { item: Ingredient; size?: string }) {
  return (
    <span
      className={`relative grid ${size} place-items-center overflow-hidden rounded-full bg-gradient-to-br ${item.tint}`}
    >
      <span aria-hidden className="absolute inset-0 animate-pulse bg-white/25" />
      <span className="animate-float relative text-2xl">{item.emoji}</span>
    </span>
  );
}

export function IngredientGrid() {
  const [open, setOpen] = useState<Ingredient | null>(null);
  const detail = open ? ingredientDetails[open.id] : undefined;
  const linked = open
    ? remedies.filter((remedy) =>
        remedy.ingredients.some((name) =>
          name.toLowerCase().includes(open.name.split(" ")[0]!.toLowerCase()),
        ),
      )
    : [];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ingredients.map((item) => (
          <button
            key={item.id}
            onClick={() => setOpen(item)}
            className="glow-card glow-lift flex items-center gap-4 p-5 text-left"
          >
            <IngredientArt item={item} />
            <span className="min-w-0">
              <span className="block font-display text-lg">{item.name}</span>
              <span className="block truncate text-xs text-muted-foreground">
                {ingredientDetails[item.id]?.local ?? item.bestFor}
              </span>
              <span className="mt-1 block text-xs text-primary">Tap for full guide →</span>
            </span>
          </button>
        ))}
      </div>

      <Dialog open={Boolean(open)} onOpenChange={(next) => !next && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          {open ? (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <IngredientArt item={open} size="size-14" />
                  <div>
                    <DialogTitle className="font-display text-xl">{open.name}</DialogTitle>
                    <DialogDescription className="text-xs">
                      {detail?.botanical} · {detail?.local}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 text-sm">
                <p className="text-muted-foreground">{detail?.description}</p>

                <div>
                  <p className="font-semibold">Skin benefits</p>
                  <ul className="mt-1 list-inside list-disc text-muted-foreground">
                    {open.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-muted/60 p-3">
                    <p className="text-xs font-semibold">Best skin type</p>
                    <p className="mt-1 text-xs text-muted-foreground">{open.bestFor}</p>
                  </div>
                  <div className="rounded-2xl bg-muted/60 p-3">
                    <p className="text-xs font-semibold">How to identify it</p>
                    <p className="mt-1 text-xs text-muted-foreground">{detail?.identify}</p>
                  </div>
                </div>

                <div>
                  <p className="font-semibold">How to prepare</p>
                  <p className="mt-1 text-muted-foreground">{open.preparation}</p>
                </div>

                <div>
                  <p className="font-semibold">Homemade recipes</p>
                  <div className="mt-2 space-y-2">
                    {open.recipes.map((recipe) => (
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

                <div>
                  <p className="font-semibold">Storage tips</p>
                  <p className="mt-1 text-muted-foreground">{open.storage}</p>
                </div>

                <p className="rounded-2xl bg-muted/50 p-3 text-xs text-muted-foreground">
                  Always patch-test behind the ear for 24 hours. This is cosmetic wellness guidance,
                  not a medical diagnosis — see a dermatologist for severe or persistent concerns.
                </p>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}