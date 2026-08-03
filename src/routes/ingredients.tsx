import { createFileRoute } from "@tanstack/react-router";

import { GlowShell, SectionTitle } from "@/components/GlowShell";
import { IngredientGrid } from "@/components/IngredientExplorer";
import { Disclaimer } from "@/components/GlowUI";

export const Route = createFileRoute("/ingredients")({
  head: () => ({
    meta: [
      { title: "Ayurvedic Ingredient Explorer — Neem, Turmeric & More | GlowVerse" },
      {
        name: "description",
        content:
          "Learn every herb in your remedies: botanical and local names, skin benefits, how to identify, prepare and store neem, turmeric, multani mitti, saffron and more.",
      },
      { property: "og:title", content: "GlowVerse Ingredient Explorer" },
      {
        property: "og:description",
        content: "Interactive cards for 14 Ayurvedic skincare ingredients with recipes and storage tips.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IngredientsPage,
});

function IngredientsPage() {
  return (
    <GlowShell>
      <SectionTitle
        eyebrow="Ingredient explorer"
        title="Know every herb before it touches your skin"
        subtitle="Tap any ingredient for its botanical name, local name, benefits, identification tips, recipes and storage."
      />
      <IngredientGrid />
      <Disclaimer />
    </GlowShell>
  );
}