// Deterministic fallback plan library for AI face scan results.
// Pure data + helpers — no server/runtime imports.

export type PlanRemedy = {
  title: string;
  ingredients: string[];
  preparation: string;
  application: string;
  leaveOn: string;
  frequency: string;
  benefits: string;
  precautions: string;
  skinTypes: string[];
};

export type PlanConcern = {
  name: string;
  label: string;
  severity: string;
  areas: string[];
  factors: string[];
  remedy: PlanRemedy;
};

export type TimelineStep = { milestone: string; expected: string };

export const DEFAULT_TIMELINE: TimelineStep[] = [
  { milestone: "Day 1", expected: "Starting point recorded — baseline photo and routine begin." },
  { milestone: "Week 1", expected: "Skin may feel calmer and slightly more hydrated with consistent care." },
  { milestone: "Week 2", expected: "Some redness or oiliness may visibly reduce for most people." },
  { milestone: "Week 4", expected: "Tone may look a little more even; texture often feels smoother." },
  { milestone: "Week 6–8", expected: "Good time for a review photo to see your personal progress." },
];

const PATCH_TEST = "Always patch-test behind the ear or inner arm for 24 hours before first face use.";

export const CONCERN_LIBRARY: Record<string, PlanConcern> = {
  Pimples: {
    name: "Pimples",
    label: "Visible concern: Active pimples",
    severity: "Mild",
    areas: ["T-zone", "Chin"],
    factors: ["Excess oil", "Clogged pores", "Stress", "Diet high in sugar/dairy"],
    remedy: {
      title: "Turmeric & Honey Spot Paste",
      ingredients: ["1/4 tsp turmeric powder", "1 tsp raw honey", "1 tsp curd"],
      preparation: "Mix into a smooth, lump-free paste in a clean glass bowl.",
      application: "Dab a thin layer directly on clean, dry breakout areas using a cotton swab.",
      leaveOn: "10–15 minutes",
      frequency: "3 times a week",
      benefits: "May help calm visible redness around blemishes and support a clearer-looking complexion.",
      precautions: `Turmeric can temporarily stain skin/fabric. Avoid on broken or oozing skin. ${PATCH_TEST}`,
      skinTypes: ["Oily", "Combination"],
    },
  },
  Acne: {
    name: "Acne",
    label: "Visible concern: Acne",
    severity: "Moderate",
    areas: ["Cheeks", "Jawline"],
    factors: ["Hormonal fluctuation", "Excess sebum", "Bacteria buildup", "Touching face often"],
    remedy: {
      title: "Neem & Tulsi Purifying Pack",
      ingredients: ["1 tbsp neem powder", "1 tsp tulsi (holy basil) powder", "Rose water to bind"],
      preparation: "Combine powders and add rose water gradually until a spreadable paste forms.",
      application: "Apply an even layer over cleansed face, avoiding the eye area.",
      leaveOn: "12–15 minutes",
      frequency: "2 times a week",
      benefits: "Traditionally used to support clearer-looking, fresher skin.",
      precautions: `May feel drying — follow with a light natural moisturizer. Discontinue if irritation occurs. ${PATCH_TEST}`,
      skinTypes: ["Oily", "Combination", "Normal"],
    },
  },
  "Acne scars": {
    name: "Acne scars",
    label: "Visible concern: Acne marks",
    severity: "Mild",
    areas: ["Cheeks"],
    factors: ["Past breakouts", "Picking/popping pimples", "Sun exposure without protection"],
    remedy: {
      title: "Lemon-Free Potato & Rosehip Fade Gel",
      ingredients: ["2 tbsp grated raw potato juice", "3 drops rosehip seed oil"],
      preparation: "Strain potato juice, mix in rosehip oil in a small bowl.",
      application: "Massage gently onto marked areas in circular motions with clean fingertips.",
      leaveOn: "15–20 minutes, then rinse with cool water",
      frequency: "3–4 times a week",
      benefits: "Potato enzymes and rosehip oil are traditionally used to support gradual, even-looking tone.",
      precautions: `Always use sun protection during the day when fading marks. ${PATCH_TEST}`,
      skinTypes: ["All skin types"],
    },
  },
  Pigmentation: {
    name: "Pigmentation",
    label: "Visible concern: Pigmentation",
    severity: "Moderate",
    areas: ["Cheeks", "Forehead"],
    factors: ["UV exposure", "Hormonal changes", "Post-inflammatory marks"],
    remedy: {
      title: "Licorice & Milk Brightening Mask",
      ingredients: ["1/2 tsp licorice (mulethi) powder", "1 tbsp raw milk", "1/2 tsp gram flour (besan)"],
      preparation: "Blend all ingredients into a smooth paste.",
      application: "Apply evenly over face and neck, avoiding eyes.",
      leaveOn: "15 minutes",
      frequency: "2–3 times a week",
      benefits: "Licorice is traditionally valued for supporting a more even-looking tone over time.",
      precautions: `Pair with daily SPF; pigmentation can worsen with unprotected sun exposure. ${PATCH_TEST}`,
      skinTypes: ["All skin types"],
    },
  },
  Tan: {
    name: "Tan",
    label: "Visible concern: Tanning",
    severity: "Mild",
    areas: ["Face", "Neck"],
    factors: ["Prolonged sun exposure", "Skipping SPF", "Outdoor activity"],
    remedy: {
      title: "Tomato & Yogurt De-Tan Pack",
      ingredients: ["1 tbsp tomato pulp", "1 tbsp plain yogurt", "1/2 tsp gram flour"],
      preparation: "Mash tomato pulp and mix thoroughly with yogurt and gram flour.",
      application: "Apply a generous layer over tanned areas.",
      leaveOn: "15–20 minutes",
      frequency: "2–3 times a week",
      benefits: "May help gently lift surface tan and refresh dull-looking skin.",
      precautions: `Tomato is acidic — avoid on broken skin or sunburn. ${PATCH_TEST}`,
      skinTypes: ["All skin types"],
    },
  },
  "Dark circles": {
    name: "Dark circles",
    label: "Visible concern: Dark circles",
    severity: "Mild",
    areas: ["Under-eye"],
    factors: ["Lack of sleep", "Screen strain", "Dehydration", "Genetics"],
    remedy: {
      title: "Cold Cucumber & Almond Oil Compress",
      ingredients: ["2 chilled cucumber slices", "2 drops almond oil"],
      preparation: "Chill cucumber slices, warm a drop of almond oil between fingertips.",
      application: "Dab almond oil gently under eyes, then rest cucumber slices over closed lids.",
      leaveOn: "10 minutes",
      frequency: "Nightly",
      benefits: "May help reduce puffiness and refresh tired-looking under-eyes.",
      precautions: `Under-eye skin is delicate — apply with a very light touch, never rub. ${PATCH_TEST}`,
      skinTypes: ["All skin types"],
    },
  },
  "Oily skin": {
    name: "Oily skin",
    label: "Visible concern: Excess oil",
    severity: "Moderate",
    areas: ["T-zone"],
    factors: ["Overactive sebaceous glands", "Humid weather", "Heavy skincare products"],
    remedy: {
      title: "Multani Mitti & Rose Water Clay Mask",
      ingredients: ["1 tbsp multani mitti (fuller's earth)", "2 tsp rose water", "1/2 tsp sandalwood powder"],
      preparation: "Whisk into a spreadable, lump-free clay paste.",
      application: "Apply an even layer over the face.",
      leaveOn: "10–12 minutes — remove while still slightly damp, never let it fully crack-dry",
      frequency: "1–2 times a week",
      benefits: "May help absorb excess surface oil and visibly refine the look of pores.",
      precautions: `Can be drying if overused — always follow with a light moisturizer. ${PATCH_TEST}`,
      skinTypes: ["Oily", "Combination"],
    },
  },
  "Dry skin": {
    name: "Dry skin",
    label: "Visible concern: Dryness",
    severity: "Mild",
    areas: ["Cheeks", "Jawline"],
    factors: ["Low humidity", "Under-hydration", "Harsh cleansers", "Weather changes"],
    remedy: {
      title: "Honey & Almond Oil Nourish Mask",
      ingredients: ["1 tbsp raw honey", "3–4 drops almond oil", "1 tsp mashed avocado (optional)"],
      preparation: "Mix ingredients into a smooth, creamy blend.",
      application: "Apply a generous layer over clean skin.",
      leaveOn: "15–20 minutes",
      frequency: "3 times a week",
      benefits: "Traditionally used to support softer, more supple-feeling skin.",
      precautions: `Honey can feel sticky — rinse thoroughly with lukewarm water. ${PATCH_TEST}`,
      skinTypes: ["Dry", "Normal"],
    },
  },
  "Combination skin": {
    name: "Combination skin",
    label: "Visible concern: Combination balance",
    severity: "Mild",
    areas: ["T-zone", "Cheeks"],
    factors: ["Uneven sebum distribution", "Weather sensitivity"],
    remedy: {
      title: "Multi-Zone Yogurt & Oat Balance Mask",
      ingredients: ["1 tbsp plain yogurt", "1 tbsp ground oats", "1/2 tsp honey"],
      preparation: "Combine into a gentle exfoliating paste.",
      application: "Apply thicker on oily T-zone, thinner on drier cheeks.",
      leaveOn: "12–15 minutes",
      frequency: "2 times a week",
      benefits: "May help gently balance different zones of the face.",
      precautions: PATCH_TEST,
      skinTypes: ["Combination"],
    },
  },
  Redness: {
    name: "Redness",
    label: "Visible concern: Redness",
    severity: "Mild",
    areas: ["Cheeks", "Nose"],
    factors: ["Sensitivity", "Weather exposure", "Over-exfoliation", "Heat"],
    remedy: {
      title: "Aloe Vera & Cucumber Cooling Gel",
      ingredients: ["2 tbsp fresh aloe vera gel", "1 tbsp cucumber juice"],
      preparation: "Blend cucumber and aloe into a smooth gel; refrigerate 10 minutes.",
      application: "Smooth a thin layer over flushed areas.",
      leaveOn: "15 minutes",
      frequency: "Daily, as needed",
      benefits: "May help soothe and visibly cool redness-prone skin.",
      precautions: `Use fresh aloe from a trusted source to avoid latex irritation. ${PATCH_TEST}`,
      skinTypes: ["Sensitive", "All skin types"],
    },
  },
  "Large pores": {
    name: "Large pores",
    label: "Visible concern: Visible pores",
    severity: "Mild",
    areas: ["Nose", "Cheeks"],
    factors: ["Excess oil", "Sun damage", "Reduced skin elasticity"],
    remedy: {
      title: "Egg White & Lemon-Free Tomato Tightening Mask",
      ingredients: ["1 tsp tomato pulp (in place of lemon)", "1/2 tsp gram flour", "1 tsp rice flour"],
      preparation: "Mix into a fine paste.",
      application: "Apply a thin, even layer avoiding the eye area.",
      leaveOn: "10 minutes",
      frequency: "2 times a week",
      benefits: "May help refine the look of enlarged pores over time.",
      precautions: PATCH_TEST,
      skinTypes: ["Oily", "Combination"],
    },
  },
  "Dull skin": {
    name: "Dull skin",
    label: "Visible concern: Dullness",
    severity: "Mild",
    areas: ["Overall face"],
    factors: ["Dead skin buildup", "Dehydration", "Poor sleep", "Pollution exposure"],
    remedy: {
      title: "Besan & Turmeric Radiance Scrub",
      ingredients: ["1 tbsp gram flour (besan)", "Pinch of turmeric", "1 tsp raw milk"],
      preparation: "Mix into a thick, gentle exfoliating paste.",
      application: "Massage in soft circles for 1–2 minutes, then leave on.",
      leaveOn: "10 minutes",
      frequency: "2 times a week",
      benefits: "May help gently buff away dullness for a fresher-looking glow.",
      precautions: `Massage gently — avoid aggressive scrubbing. ${PATCH_TEST}`,
      skinTypes: ["All skin types"],
    },
  },
  "Uneven skin tone": {
    name: "Uneven skin tone",
    label: "Visible concern: Uneven tone",
    severity: "Moderate",
    areas: ["Cheeks", "Forehead"],
    factors: ["Sun exposure", "Old scars", "Inconsistent skincare"],
    remedy: {
      title: "Saffron & Milk Evening Mask",
      ingredients: ["2–3 saffron strands", "2 tbsp raw milk", "1/2 tsp honey"],
      preparation: "Soak saffron in warm milk for 15 minutes, then mix in honey.",
      application: "Apply evenly across the face with a soft brush or fingertips.",
      leaveOn: "15–20 minutes",
      frequency: "3 times a week",
      benefits: "Traditionally used to support a brighter, more even-looking tone.",
      precautions: PATCH_TEST,
      skinTypes: ["All skin types"],
    },
  },
  "Dehydrated skin": {
    name: "Dehydrated skin",
    label: "Visible concern: Dehydration",
    severity: "Mild",
    areas: ["Overall face"],
    factors: ["Low water intake", "AC/heating exposure", "Skipping moisturizer"],
    remedy: {
      title: "Aloe Vera & Glycerin Hydration Gel",
      ingredients: ["2 tbsp fresh aloe vera gel", "3 drops vegetable glycerin"],
      preparation: "Whisk together until smooth.",
      application: "Apply as a light layer over clean, damp skin.",
      leaveOn: "Leave on as a leave-in gel (no rinse needed)",
      frequency: "Daily, morning and night",
      benefits: "May help support a plumper, more hydrated look.",
      precautions: PATCH_TEST,
      skinTypes: ["Dry", "Dehydrated", "All skin types"],
    },
  },
};

export function fallbackConcern(name: string): PlanConcern {
  return (
    CONCERN_LIBRARY[name] ?? {
      name,
      label: `Visible concern: ${name}`,
      severity: "Mild",
      areas: ["Face"],
      factors: ["Lifestyle and environmental factors"],
      remedy: {
        title: `Gentle Natural Care for ${name}`,
        ingredients: ["1 tbsp aloe vera gel", "1 tsp rose water"],
        preparation: "Mix into a smooth gel.",
        application: "Apply a thin layer to clean skin.",
        leaveOn: "10–15 minutes",
        frequency: "2–3 times a week",
        benefits: "May support overall skin comfort and hydration.",
        precautions: PATCH_TEST,
        skinTypes: ["All skin types"],
      },
    }
  );
}

export const DEFAULT_ROUTINE = {
  morning: [
    "Splash face with cool water and pat dry",
    "Apply aloe vera gel as a light hydrating base",
    "Massage in a light natural oil (jojoba/almond) if dry",
    "Apply SPF or sit away from direct harsh sun",
  ],
  night: [
    "Double cleanse with a gentle natural cleanser",
    "Apply chosen remedy 2–3 nights a week",
    "Finish with a light moisturizer",
    "Gently massage upward for 1–2 minutes",
  ],
  weekly: [
    "One exfoliating scrub session",
    "One deep hydration mask",
    "Trim/clean pillowcases and makeup brushes",
  ],
};

export const DEFAULT_LIFESTYLE = {
  foods: ["Water-rich fruits (watermelon, cucumber)", "Leafy greens", "Nuts and seeds", "Green tea"],
  avoid: ["Excess sugar and fried food", "Late nights", "Touching face with unwashed hands"],
  faceYoga: ["Cheek puff and hold for 10 seconds, 3 sets", "Gentle jaw and neck stretches morning and night"],
  waterLitres: 2.5,
  sleepHours: 8,
};
