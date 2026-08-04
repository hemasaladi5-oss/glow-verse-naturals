/** Maps declared health conditions to gentle, natural adjustments and doctor suggestions. */

export type HealthFocus = {
  condition: string;
  emoji: string;
  why: string;
  herbs: string[];
  foods: string[];
  avoid: string[];
  specialist: string;
};

const FOCUS: HealthFocus[] = [
  {
    condition: "PCOS / PCOD",
    emoji: "🌼",
    why: "Hormonal shifts often show up as jawline acne, oiliness and unwanted hair.",
    herbs: ["Spearmint tea", "Neem", "Tulsi", "Manjistha"],
    foods: ["Flaxseed", "Cinnamon water", "Low-GI millets", "Leafy greens"],
    avoid: ["Refined sugar", "Excess dairy", "Deep-fried snacks"],
    specialist: "Gynecologist or endocrinologist",
  },
  {
    condition: "Thyroid disorder",
    emoji: "🦋",
    why: "Thyroid changes can leave skin dry, dull and slow to heal.",
    herbs: ["Ashwagandha (ask your doctor)", "Coriander water", "Amla"],
    foods: ["Brazil nuts", "Pumpkin seeds", "Cooked greens", "Iodised salt in moderation"],
    avoid: ["Raw cabbage in excess", "Very late dinners", "Crash diets"],
    specialist: "Endocrinologist",
  },
  {
    condition: "Diabetes",
    emoji: "🩺",
    why: "Higher blood sugar slows wound healing and dries the skin barrier.",
    herbs: ["Fenugreek water", "Bitter gourd juice", "Aloe vera gel"],
    foods: ["Whole grains", "Chia", "Berries", "Plenty of water"],
    avoid: ["Honey-heavy masks eaten as sweets", "Sugary drinks", "Long hot showers"],
    specialist: "Diabetologist or dermatologist",
  },
  {
    condition: "Vitamin deficiency",
    emoji: "🍊",
    why: "Low vitamin C, D, B12 or iron shows as dullness, dark circles and hair fall.",
    herbs: ["Amla", "Moringa", "Curry leaves"],
    foods: ["Citrus", "Sesame", "Dates", "Sunlight before 10 am"],
    avoid: ["Skipping breakfast", "Tea right after meals"],
    specialist: "General physician",
  },
  {
    condition: "Sensitive skin",
    emoji: "🌱",
    why: "Your barrier reacts fast, so remedies must stay short and single-ingredient.",
    herbs: ["Aloe vera", "Sandalwood", "Rose water"],
    foods: ["Cooling curd", "Coconut water", "Cucumber"],
    avoid: ["Turmeric on raw skin", "Lemon juice", "Baking soda scrubs"],
    specialist: "Dermatologist",
  },
  {
    condition: "Food allergies",
    emoji: "🥗",
    why: "Food triggers can flare hives and breakouts within hours.",
    herbs: ["Tulsi", "Ginger", "Coriander"],
    foods: ["Simple home-cooked meals", "Probiotic curd"],
    avoid: ["Your known trigger foods", "Packaged sauces"],
    specialist: "Allergist or dietitian",
  },
  {
    condition: "Skincare allergies",
    emoji: "🧪",
    why: "Patch-testing matters even more with kitchen ingredients.",
    herbs: ["Aloe vera", "Oats"],
    foods: ["Anti-inflammatory greens", "Omega-3 seeds"],
    avoid: ["Essential oils", "Fragranced rose water", "Multi-ingredient packs"],
    specialist: "Dermatologist",
  },
];

export function focusFor(conditions: string[] | null | undefined) {
  const list = conditions ?? [];
  return FOCUS.filter((item) => list.includes(item.condition));
}

export function pregnancyNote(pregnant: boolean | null | undefined) {
  return pregnant
    ? "Pregnancy-safe mode: we skip strong essential oils, retinoid-like herbs and internal ashwagandha. Confirm every remedy with your obstetrician."
    : null;
}
