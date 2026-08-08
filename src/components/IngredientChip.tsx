import { useState } from "react";

import { IngredientDialog } from "@/components/IngredientExplorer";
import { imageForIngredient, slugForIngredient } from "@/lib/ingredient-images";
import { ingredientDetails } from "@/lib/ingredient-extra";
import { ingredients } from "@/lib/glow-extra";

/** Small clickable chip that shows an ingredient's tiny image + name; opens the shared detail popup. */
export function IngredientChip({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const image = imageForIngredient(label);
  const slug = slugForIngredient(label);
  const known = slug ? ingredients.find((item) => item.id === slug) : undefined;
  const detail = slug ? ingredientDetails[slug] : undefined;

  if (!image && !detail) {
    return (
      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">{label}</span>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-1 pr-2.5 text-xs text-primary transition hover:bg-primary/20"
      >
        {image ? (
          <img
            src={image}
            alt={known?.name ?? label}
            loading="lazy"
            className="size-5 rounded-full object-cover"
          />
        ) : null}
        <span className="truncate">{label}</span>
      </button>
      <IngredientDialog
        open={open}
        onOpenChange={setOpen}
        name={known?.name ?? label}
        slug={slug}
        known={known}
      />
    </>
  );
}
