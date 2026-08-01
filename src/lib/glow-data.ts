// Static content library for GlowVerse: natural remedies, Ayurveda, nutrition
// and challenge programs. All guidance is wellness-only, never medical.

export type Remedy = {
  id: string;
  title: string;
  category: "Face Pack" | "Scrub" | "Cleanser" | "Toner" | "Lip" | "Hair" | "Nail" | "Body";
  concerns: string[];
  skinTypes: string[];
  ingredients: string[];
  preparation: string;
  application: string;
  frequency: string;
  benefits: string;
  time: string;
};

export const remedies: Remedy[] = [
  {
    id: "turmeric-honey-pack",
    title: "Turmeric + Honey Glow Pack",
    category: "Face Pack",
    concerns: ["Pimples", "Acne", "Dull skin", "Redness"],
    skinTypes: ["Oily", "Combination", "Normal"],
    ingredients: ["1/4 tsp turmeric", "1 tsp raw honey", "1 tsp curd"],
    preparation: "Mix into a smooth, lump-free paste in a glass bowl.",
    application: "Apply a thin layer on cleansed skin, avoid eyes. Rinse after 10 minutes with lukewarm water.",
    frequency: "2 times a week",
    benefits: "Calms active breakouts, evens tone and adds instant softness.",
    time: "2–3 weeks for visible calming",
  },
  {
    id: "multani-rose-pack",
    title: "Multani Mitti + Rose Water Oil Control",
    category: "Face Pack",
    concerns: ["Oily skin", "Large pores", "Acne"],
    skinTypes: ["Oily", "Combination"],
    ingredients: ["1 tbsp multani mitti", "2 tsp rose water", "1/2 tsp sandalwood powder"],
    preparation: "Whisk into a spreadable clay paste.",
    application: "Apply evenly, remove while still slightly damp — never let clay fully dry and crack.",
    frequency: "1–2 times a week",
    benefits: "Absorbs excess oil, visibly tightens pores.",
    time: "1–2 weeks",
  },
  {
    id: "aloe-cucumber-gel",
    title: "Aloe + Cucumber Cooling Gel",
    category: "Toner",
    concerns: ["Redness", "Dehydrated skin", "Tan", "Dry skin"],
    skinTypes: ["All"],
    ingredients: ["2 tbsp fresh aloe vera gel", "2 tbsp cucumber juice"],
    preparation: "Blend, strain and store in a glass jar in the fridge for up to 3 days.",
    application: "Pat over the face morning and night with clean fingertips.",
    frequency: "Daily",
    benefits: "Instantly cools irritation, restores hydration and bounce.",
    time: "3–5 days",
  },
  {
    id: "besan-rice-scrub",
    title: "Besan + Rice Flour Gentle Polish",
    category: "Scrub",
    concerns: ["Dull skin", "Uneven skin tone", "Tan"],
    skinTypes: ["Normal", "Oily", "Combination"],
    ingredients: ["1 tbsp gram flour (besan)", "1 tsp rice flour", "2 tsp raw milk"],
    preparation: "Mix into a soft grainy paste and rest for 2 minutes.",
    application: "Massage in gentle upward circles for 60 seconds, then rinse.",
    frequency: "Once a week",
    benefits: "Lifts dead cells, brightens and smooths texture.",
    time: "2 weeks",
  },
  {
    id: "potato-eye-pads",
    title: "Potato + Green Tea Under-Eye Pads",
    category: "Face Pack",
    concerns: ["Dark circles", "Dull skin"],
    skinTypes: ["All"],
    ingredients: ["2 tbsp grated potato juice", "1 tbsp chilled green tea", "Cotton pads"],
    preparation: "Soak cotton pads in the chilled mix.",
    application: "Rest pads under the eyes for 10 minutes while lying back.",
    frequency: "4 times a week",
    benefits: "Reduces puffiness and lightens tired shadows.",
    time: "3–4 weeks",
  },
  {
    id: "neem-tulsi-cleanser",
    title: "Neem + Tulsi Clarifying Cleanser",
    category: "Cleanser",
    concerns: ["Acne", "Pimples", "Oily skin"],
    skinTypes: ["Oily", "Combination"],
    ingredients: ["6 neem leaves", "6 tulsi leaves", "1 tsp honey"],
    preparation: "Boil leaves in 1 cup water, cool, blend with honey.",
    application: "Massage on damp skin for 30 seconds and rinse.",
    frequency: "Once daily (night)",
    benefits: "Keeps pores clear without stripping the skin barrier.",
    time: "2–3 weeks",
  },
  {
    id: "saffron-milk-pack",
    title: "Saffron + Milk Radiance Pack",
    category: "Face Pack",
    concerns: ["Pigmentation", "Dull skin", "Uneven skin tone"],
    skinTypes: ["Dry", "Normal"],
    ingredients: ["4 saffron strands", "1 tbsp raw milk", "1/2 tsp sandalwood powder"],
    preparation: "Soak saffron in milk for 20 minutes, then mix with sandalwood.",
    application: "Brush on, leave 15 minutes, rinse with cool water.",
    frequency: "2 times a week",
    benefits: "Softens pigmentation, gives a lit-from-within finish.",
    time: "4–6 weeks",
  },
  {
    id: "licorice-manjistha",
    title: "Licorice + Manjistha Spot Care",
    category: "Face Pack",
    concerns: ["Acne scars", "Pigmentation", "Uneven skin tone"],
    skinTypes: ["All"],
    ingredients: ["1/2 tsp licorice powder", "1/2 tsp manjistha powder", "1 tsp rose water"],
    preparation: "Blend into a thin paste.",
    application: "Dab only on marks, leave 12 minutes, rinse.",
    frequency: "3 times a week",
    benefits: "Fades post-acne marks and calms uneven tone.",
    time: "6–8 weeks",
  },
  {
    id: "coconut-lip-balm",
    title: "Coconut + Beet Lip Repair",
    category: "Lip",
    concerns: ["Dry skin", "Dehydrated skin"],
    skinTypes: ["All"],
    ingredients: ["1 tsp coconut oil", "2 drops beetroot juice", "Pinch of sugar"],
    preparation: "Warm the oil slightly and stir everything together.",
    application: "Scrub 20 seconds, wipe, then leave a thin layer overnight.",
    frequency: "3 times a week",
    benefits: "Softens flaky lips and adds a natural tint.",
    time: "1 week",
  },
  {
    id: "amla-hair-rinse",
    title: "Amla + Green Tea Hair Rinse",
    category: "Hair",
    concerns: ["Dull skin"],
    skinTypes: ["All"],
    ingredients: ["1 tbsp amla powder", "1 cup brewed green tea"],
    preparation: "Steep amla in warm green tea for 15 minutes and strain.",
    application: "Pour over hair after shampoo, wait 5 minutes, rinse.",
    frequency: "Once a week",
    benefits: "Boosts shine and supports scalp health.",
    time: "3 weeks",
  },
  {
    id: "almond-body-oil",
    title: "Almond + Rose Body Glow Oil",
    category: "Body",
    concerns: ["Dry skin", "Dull skin"],
    skinTypes: ["Dry", "Normal"],
    ingredients: ["2 tbsp almond oil", "1 tsp rose water", "2 drops vitamin E"],
    preparation: "Shake together in a small bottle before each use.",
    application: "Massage on damp skin right after a shower.",
    frequency: "Daily",
    benefits: "Locks in moisture for a satin body glow.",
    time: "1–2 weeks",
  },
  {
    id: "tomato-nail-soak",
    title: "Tomato + Olive Nail Soak",
    category: "Nail",
    concerns: ["Dull skin"],
    skinTypes: ["All"],
    ingredients: ["2 tbsp tomato juice", "1 tsp olive oil"],
    preparation: "Warm slightly and pour into a small bowl.",
    application: "Soak nails 10 minutes, then push back cuticles gently.",
    frequency: "Twice a week",
    benefits: "Strengthens brittle nails and brightens tips.",
    time: "3 weeks",
  },
];

export type Concern = {
  name: string;
  why: string;
  ingredients: string[];
  remedyIds: string[];
  morning: string;
  night: string;
  weekly: string;
  timeline: string;
  lifestyle: string[];
};

export const concerns: Concern[] = [
  {
    name: "Pimples & Acne",
    why: "Excess oil, clogged pores, sugar-heavy snacking, stress hormones and touching your face.",
    ingredients: ["Neem", "Tulsi", "Turmeric", "Multani Mitti", "Honey"],
    remedyIds: ["turmeric-honey-pack", "neem-tulsi-cleanser", "multani-rose-pack"],
    morning: "Rose water rinse → aloe gel → light almond oil dab on dry spots.",
    night: "Neem-tulsi cleanse → turmeric-honey spot dab → sleep on a clean pillowcase.",
    weekly: "One multani mitti clay mask + one gentle besan polish.",
    timeline: "2–4 weeks for calmer skin; marks fade over 6–8 weeks.",
    lifestyle: ["Stress", "Late nights", "High-sugar diet", "Dehydration"],
  },
  {
    name: "Acne Scars",
    why: "Healing marks from past breakouts, worsened by picking and sun exposure.",
    ingredients: ["Licorice", "Manjistha", "Saffron", "Aloe Vera", "Rose Water"],
    remedyIds: ["licorice-manjistha", "saffron-milk-pack", "aloe-cucumber-gel"],
    morning: "Aloe gel → sun shade (hat/umbrella) whenever outdoors.",
    night: "Licorice + manjistha dab on marks only.",
    weekly: "Saffron-milk radiance pack twice a week.",
    timeline: "6–10 weeks of consistency.",
    lifestyle: ["Picking spots", "Sun exposure", "Low vitamin C intake"],
  },
  {
    name: "Pigmentation & Tan",
    why: "UV exposure, heat, friction and hormonal shifts increase melanin activity.",
    ingredients: ["Saffron", "Sandalwood", "Curd", "Tomato", "Rice Flour"],
    remedyIds: ["saffron-milk-pack", "besan-rice-scrub", "aloe-cucumber-gel"],
    morning: "Cool rose water → aloe → cover up from direct sun.",
    night: "Curd + rice flour massage for 2 minutes, rinse.",
    weekly: "One brightening pack + one gentle polish.",
    timeline: "4–8 weeks.",
    lifestyle: ["Midday sun", "Skipping hydration", "Hot showers"],
  },
  {
    name: "Dark Circles",
    why: "Sleep debt, screen strain, low iron and dehydration.",
    ingredients: ["Potato", "Cucumber", "Green Tea", "Almond Oil"],
    remedyIds: ["potato-eye-pads", "aloe-cucumber-gel"],
    morning: "Chilled green tea pads for 5 minutes while you plan your day.",
    night: "Two drops almond oil tapped gently around the eyes.",
    weekly: "Three potato-green tea pad sessions.",
    timeline: "3–5 weeks with 7–8 hours of sleep.",
    lifestyle: ["Lack of sleep", "Screen time", "Low iron", "Dehydration"],
  },
  {
    name: "Dry & Dehydrated Skin",
    why: "Low water intake, harsh cleansers, weather changes and a weakened barrier.",
    ingredients: ["Honey", "Curd", "Coconut Oil", "Almond Oil", "Aloe Vera"],
    remedyIds: ["aloe-cucumber-gel", "almond-body-oil", "coconut-lip-balm"],
    morning: "Water-only rinse → aloe gel while damp → almond oil seal.",
    night: "Honey mask for 10 minutes, then coconut oil on dry patches.",
    weekly: "Two honey-curd hydration masks.",
    timeline: "1–2 weeks.",
    lifestyle: ["Under 2L water", "Hot showers", "Air conditioning", "Skipping meals"],
  },
  {
    name: "Oily Skin & Large Pores",
    why: "Overactive sebaceous glands, over-washing and heavy products.",
    ingredients: ["Multani Mitti", "Rose Water", "Green Tea", "Neem", "Cucumber"],
    remedyIds: ["multani-rose-pack", "neem-tulsi-cleanser", "besan-rice-scrub"],
    morning: "Green tea rinse → rose water mist → aloe gel (no heavy oil).",
    night: "Neem-tulsi cleanse → cucumber toner.",
    weekly: "Two clay masks.",
    timeline: "2–3 weeks.",
    lifestyle: ["Fried food", "Over-cleansing", "Humidity", "Stress"],
  },
  {
    name: "Dull & Uneven Tone",
    why: "Dead cell build-up, poor sleep, low antioxidants and dehydration.",
    ingredients: ["Besan", "Rice Flour", "Saffron", "Amla", "Green Tea"],
    remedyIds: ["besan-rice-scrub", "saffron-milk-pack", "turmeric-honey-pack"],
    morning: "Rose water → aloe → 5 minutes face massage upward.",
    night: "Curd swipe for 5 minutes, rinse, then almond oil.",
    weekly: "One polish + one radiance pack.",
    timeline: "2–4 weeks.",
    lifestyle: ["Low sleep", "Low fruit intake", "Smoke/pollution"],
  },
];

export const ayurvedaHub = {
  daily: [
    "Rinse with plain cool water on waking — no soap before your body is awake.",
    "Abhyanga: 3-minute face and neck oil massage with almond or coconut oil.",
    "Ubtan cleanse (besan + turmeric + milk) instead of foaming face wash.",
    "Rose water mist to close the routine and balance pitta heat.",
  ],
  seasonal: [
    "Summer (Pitta): sandalwood, khus, cucumber, coconut water. Avoid heating spices.",
    "Monsoon (Kapha): neem, tulsi, triphala rinse, light clay masks.",
    "Winter (Vata): sesame oil massage, honey masks, warm ghee-rich food.",
    "Spring: detox with amla, mint water and gentle besan polish.",
  ],
  herbs: [
    { name: "Neem", use: "Purifies, keeps breakouts in check" },
    { name: "Tulsi", use: "Antibacterial, calms irritation" },
    { name: "Manjistha", use: "Blood purifier for clearer tone" },
    { name: "Licorice (Yashtimadhu)", use: "Softens dark spots" },
    { name: "Amla", use: "Vitamin C for collagen support" },
    { name: "Sandalwood", use: "Cools redness, refines pores" },
    { name: "Turmeric", use: "Anti-inflammatory glow booster" },
    { name: "Saffron", use: "Brightens dull complexion" },
  ],
  oils: [
    "Kumkumadi-style almond + saffron oil for radiance (2 drops at night).",
    "Coconut oil for dry, flaky skin and body massage.",
    "Sesame oil for winter vata dryness.",
    "Rosehip or almond oil for scars and under-eye softness.",
  ],
  massage: [
    "Start at the chin, sweep upward to the ears — 10 strokes.",
    "Circle the cheekbones outward with two fingers — 10 circles.",
    "Tap under the eyes with ring fingers — 20 taps for lymph flow.",
    "Finish with forehead sweeps from brows to hairline — 10 sweeps.",
  ],
  faceYoga: [
    "Fish face: suck in cheeks, hold 10 seconds, 5 reps.",
    "Cheek lifter: smile wide, lift with fingertips, hold 15 seconds.",
    "Brow smoother: press brows and slide outward, 10 reps.",
    "Jaw release: chew-motion with lips closed, 20 counts.",
  ],
  breath: [
    "Anulom Vilom (alternate nostril) — 5 minutes for calm skin.",
    "Sheetali (cooling breath) — 8 rounds for redness and heat.",
    "Bhramari (humming) — 5 rounds before bed.",
  ],
  lifestyle: [
    "Sleep before 11 pm — the skin repairs on a rhythm.",
    "10 minutes of morning sunlight and gentle stretching.",
    "Screens off 30 minutes before bed.",
    "Journal 3 lines a day to lower stress-driven breakouts.",
  ],
};

export const nutrition = {
  groups: [
    {
      title: "Fruits",
      items: ["Amla", "Papaya", "Oranges", "Pomegranate", "Berries", "Guava"],
      why: "Vitamin C and antioxidants for collagen and brightness.",
    },
    {
      title: "Vegetables",
      items: ["Spinach", "Beetroot", "Carrot", "Cucumber", "Bottle gourd", "Tomato"],
      why: "Iron, beta-carotene and water for even, hydrated skin.",
    },
    {
      title: "Seeds & Nuts",
      items: ["Flaxseed", "Chia", "Pumpkin seeds", "Walnuts", "Almonds"],
      why: "Omega-3, zinc and vitamin E to calm inflammation.",
    },
    {
      title: "Healthy Fats",
      items: ["Ghee", "Coconut", "Avocado", "Cold-pressed sesame oil"],
      why: "Support the skin barrier and hormone balance.",
    },
    {
      title: "Herbal Drinks",
      items: ["Green tea", "Tulsi tea", "Coriander water", "Fennel water"],
      why: "Gentle antioxidant support and better digestion.",
    },
  ],
  drinks: [
    {
      name: "Glow Green Smoothie",
      recipe: "Spinach + banana + amla + chia + coconut water. Blend, drink fresh.",
    },
    { name: "Beet Rose Juice", recipe: "Beetroot + carrot + a splash of rose water + lemon." },
    {
      name: "Cucumber Mint Detox Water",
      recipe: "Cucumber slices + mint + lemon in 1L water, infuse 2 hours.",
    },
    { name: "Turmeric Night Milk", recipe: "Warm milk + pinch turmeric + 2 saffron strands." },
  ],
  weekPlan: [
    { day: "Mon", plan: "Amla shot • spinach dal • pumpkin seeds • 3L water" },
    { day: "Tue", plan: "Papaya bowl • besan chilla • walnut snack • tulsi tea" },
    { day: "Wed", plan: "Green smoothie • veg khichdi • curd • detox water" },
    { day: "Thu", plan: "Pomegranate • millet roti + sabzi • almonds" },
    { day: "Fri", plan: "Orange • moong salad • flaxseed sprinkle • green tea" },
    { day: "Sat", plan: "Beet juice • paneer bowl • dark chocolate square" },
    { day: "Sun", plan: "Fruit platter • home meal of choice • turmeric milk" },
  ],
};

export type ProgramDay = {
  day: number;
  morning: string;
  remedy: string;
  food: string;
  water: string;
  faceYoga: string;
  meditation: string;
  sleep: string;
  affirmation: string;
};

const affirmations = [
  "My skin is healing at its own perfect pace.",
  "I choose nature over quick fixes.",
  "Consistency is my glow secret.",
  "I am kind to my skin and to myself.",
  "Hydration is self-respect.",
  "My glow grows with my habits.",
  "I glow because I care, not because I compare.",
];

const remedyRotation = [
  "Turmeric + honey glow pack",
  "Aloe + cucumber cooling gel",
  "Multani mitti clay mask",
  "Besan + rice flour polish",
  "Saffron + milk radiance pack",
  "Potato + green tea eye pads",
  "Neem + tulsi cleanse + rose water mist",
];

const foods = [
  "Amla shot + soaked almonds",
  "Papaya bowl",
  "Green smoothie",
  "Pomegranate + walnuts",
  "Cucumber mint detox water",
  "Spinach dal + curd",
  "Turmeric night milk",
];

export function buildProgram(days: number): ProgramDay[] {
  return Array.from({ length: days }, (_, index) => ({
    day: index + 1,
    morning: "Cool water rinse → rose water mist → aloe gel → 3-min face massage",
    remedy: remedyRotation[index % remedyRotation.length]!,
    food: foods[index % foods.length]!,
    water: `${(2.5 + ((index % 3) * 0.25)).toFixed(2)} L`,
    faceYoga: ["Fish face", "Cheek lifter", "Brow smoother", "Jaw release"][index % 4]!,
    meditation: `${5 + (index % 3) * 5} min guided breathing`,
    sleep: "7–8 hours, lights out by 11 pm",
    affirmation: affirmations[index % affirmations.length]!,
  }));
}

export const programs = [
  { id: "7", title: "7-Day Glow Challenge", days: 7, blurb: "Reset hydration, sleep and one daily remedy." },
  { id: "14", title: "14-Day Clear Skin Challenge", days: 14, blurb: "Calm breakouts with neem, clay and clean eating." },
  { id: "30", title: "30-Day Natural Transformation", days: 30, blurb: "Full Ayurvedic routine, food plan and face yoga." },
];

export const quotes = [
  "Glow is a habit, not a filter.",
  "Your skin listens to how you live.",
  "Nature works slowly, then all at once.",
  "Water, sleep, sunlight — the original glow trio.",
  "Be patient with your skin; it is rebuilding.",
];

export const dailyTips = [
  "Rinse your face with plain cool water before touching any product.",
  "Change your pillowcase twice a week to keep breakouts down.",
  "Drink one glass of water before your morning tea or coffee.",
  "Never let a clay mask fully dry and crack on your skin.",
  "Patch-test every new ingredient behind your ear for 24 hours.",
  "Finish every remedy with rose water to rebalance your skin.",
  "Massage upward — always against gravity.",
  "Add one vitamin C fruit to your day for brighter tone.",
];

export const trendingHacks = [
  "Ice-rolling with green tea cubes before college for instant depuff.",
  "Rice water toner kept in a spray bottle in the fridge.",
  "Aloe + honey overnight mask for a dewy morning face.",
  "Cucumber juice ice cubes for redness after sun.",
];

export const challenges = [
  "Drink 3L of water and log every glass.",
  "Do a 5-minute face massage before bed.",
  "Swap one packaged snack for a fruit today.",
  "Sleep by 11 pm and keep your phone out of bed.",
  "Try one new homemade remedy and note how your skin feels.",
];

export const checklistItems = [
  "Morning water rinse",
  "Rose water mist",
  "Aloe hydration",
  "3L water",
  "Face yoga",
  "Night cleanse",
  "Sleep by 11 pm",
];

export const seasonalTips = [
  { season: "Summer", tip: "Sandalwood + cucumber packs, coconut water, avoid midday sun." },
  { season: "Monsoon", tip: "Neem-tulsi cleanse, light clay masks, keep skin dry and clean." },
  { season: "Winter", tip: "Honey masks, sesame oil massage, warm ghee-rich meals." },
  { season: "Spring", tip: "Amla detox water, gentle besan polish, mint-infused rinses." },
];

/** Pick a stable item for the current calendar day. */
export function pickForToday<T>(items: T[], offset = 0): T {
  const dayIndex = Math.floor(Date.now() / 86_400_000) + offset;
  return items[dayIndex % items.length]!;
}