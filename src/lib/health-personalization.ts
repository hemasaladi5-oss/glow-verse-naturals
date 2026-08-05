/** Maps declared health conditions to gentle, natural adjustments and doctor suggestions. */

export type HealthFocus = {
  condition: string;
  emoji: string;
  why: string;
  herbs: string[];
  foods: string[];
  avoid: string[];
  specialist: string;
  hydration?: string;
  sleep?: string;
  stress?: string;
  faceYoga?: string;
};

/** Shown whenever a user reports a medical condition during onboarding. */
export const MEDICAL_CONDITION_NOTICE =
  "These conditions may influence your skin health. GlowVerse AI provides personalized wellness guidance only and does not replace professional medical advice. Please consult a qualified healthcare professional.";

export const ONBOARDING_CONDITIONS = ["PCOS", "PCOD", "Thyroid Disorder", "Diabetes", "None"];

export const MEDICAL_CONDITIONS = ["PCOS", "PCOD", "Thyroid Disorder", "Diabetes"];

const FOCUS: HealthFocus[] = [
  {
    condition: "PCOS",
    emoji: "🌼",
    why: "Hormonal shifts often show up as jawline acne, oiliness and unwanted hair.",
    herbs: ["Spearmint tea", "Neem", "Tulsi", "Manjistha"],
    foods: ["Flaxseed", "Cinnamon water", "Low-GI millets", "Leafy greens"],
    avoid: ["Refined sugar", "Excess dairy", "Deep-fried snacks"],
    specialist: "Gynecologist or endocrinologist",
    hydration: "Add 0.5 L to your daily target and sip warm water with fennel between meals.",
    sleep: "Aim for 8–9 hours with a fixed bedtime — irregular sleep worsens hormonal acne.",
    stress: "10 minutes of slow breathing or yoga nidra daily helps cortisol-driven flares.",
    faceYoga: "Jawline Lift and Double Chin Reduction target where hormonal puffiness settles.",
  },
  {
    condition: "PCOD",
    emoji: "🌷",
    why: "Cycle irregularity often pairs with oiliness, jawline breakouts and slow healing.",
    herbs: ["Spearmint tea", "Shatavari (ask your doctor)", "Tulsi"],
    foods: ["Flaxseed", "Millets", "Pumpkin seeds", "Seasonal fruit over juice"],
    avoid: ["Sugary drinks", "Very long gaps between meals", "Crash diets"],
    specialist: "Gynecologist",
    hydration: "Keep water steady through the day rather than large amounts at night.",
    sleep: "8 hours, screens off 45 minutes before bed.",
    stress: "Gentle walking after dinner plus journaling helps mood and skin.",
    faceYoga: "Cheek Lift and Face Lymphatic Massage ease fluid retention.",
  },
  {
    condition: "Thyroid Disorder",
    emoji: "🦋",
    why: "Thyroid changes can leave skin dry, dull and slow to heal.",
    herbs: ["Ashwagandha (ask your doctor)", "Coriander water", "Amla"],
    foods: ["Brazil nuts", "Pumpkin seeds", "Cooked greens", "Iodised salt in moderation"],
    avoid: ["Raw cabbage in excess", "Very late dinners", "Crash diets"],
    specialist: "Endocrinologist",
    hydration: "Warm water through the day suits dryness better than chilled water.",
    sleep: "8–9 hours; fatigue is common, so protect a consistent wake time.",
    stress: "Restorative yoga over high-intensity workouts on low-energy days.",
    faceYoga: "Neck Stretch and Forehead Relaxation for puffiness and tension.",
  },
  {
    condition: "Diabetes",
    emoji: "🩺",
    why: "Higher blood sugar slows wound healing and dries the skin barrier.",
    herbs: ["Fenugreek water", "Bitter gourd juice", "Aloe vera gel"],
    foods: ["Whole grains", "Chia", "Berries", "Plenty of water"],
    avoid: ["Honey-heavy masks eaten as sweets", "Sugary drinks", "Long hot showers"],
    specialist: "Diabetologist or dermatologist",
    hydration: "Sip regularly — dehydration raises both dryness and blood sugar readings.",
    sleep: "7–8 hours; poor sleep worsens insulin resistance.",
    stress: "Post-meal 10-minute walks calm both stress and glucose spikes.",
    faceYoga: "Face Lymphatic Massage with very light pressure; never on broken skin.",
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
  // Legacy profiles stored a combined "PCOS / PCOD" and lowercase "Thyroid disorder".
  const list = (conditions ?? []).flatMap((item) =>
    item === "PCOS / PCOD"
      ? ["PCOS", "PCOD"]
      : item === "Thyroid disorder"
        ? ["Thyroid Disorder"]
        : [item],
  );
  return FOCUS.filter((item) => list.includes(item.condition));
}

export function pregnancyNote(pregnant: boolean | null | undefined) {
  return pregnant
    ? "Pregnancy-safe mode: we skip strong essential oils, retinoid-like herbs and internal ashwagandha. Confirm every remedy with your obstetrician."
    : null;
}
