/** Ingredient gallery, face yoga library, badges, notifications and the daily feed. */

import { dailyTips, pickForToday, quotes, remedies } from "./glow-data";

export type Ingredient = {
  id: string;
  name: string;
  emoji: string;
  tint: string;
  benefits: string[];
  uses: string[];
  preparation: string;
  bestFor: string;
  recipes: { title: string; steps: string }[];
  storage: string;
};

export const ingredients: Ingredient[] = [
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    emoji: "🌿",
    tint: "from-emerald-200/70 to-lime-100/70",
    benefits: ["Deep hydration", "Calms redness", "Speeds healing of pimple marks"],
    uses: ["Overnight gel", "After-sun soother", "Base for face packs"],
    preparation: "Slice a leaf, drain the yellow latex for 10 minutes, scoop the clear gel and blend smooth.",
    bestFor: "All skin types, especially sensitive and sunburnt",
    recipes: [
      { title: "Aloe + rose night gel", steps: "2 tsp aloe gel + 1 tsp rose water. Pat on at night, rinse in the morning." },
      { title: "Aloe ice cubes", steps: "Freeze aloe gel in a tray, glide one cube over the face for 1 minute on hot days." },
    ],
    storage: "Fresh gel keeps 7 days refrigerated in a glass jar.",
  },
  {
    id: "neem",
    name: "Neem",
    emoji: "🍃",
    tint: "from-green-200/70 to-teal-100/70",
    benefits: ["Antibacterial", "Controls oil", "Reduces active breakouts"],
    uses: ["Acne spot paste", "Weekly clarifying pack", "Neem water rinse"],
    preparation: "Boil 10 neem leaves in 1 cup water for 5 minutes, cool and strain — or grind fresh leaves to a paste.",
    bestFor: "Oily and acne-prone skin",
    recipes: [
      { title: "Neem + multani clay pack", steps: "1 tsp neem powder + 1 tsp multani mitti + rose water. 10 minutes, twice a week." },
      { title: "Neem rinse", steps: "Use cooled neem water as a final rinse after cleansing." },
    ],
    storage: "Neem water lasts 3 days chilled; powder keeps 6 months airtight.",
  },
  {
    id: "turmeric",
    name: "Turmeric",
    emoji: "🌼",
    tint: "from-amber-200/70 to-yellow-100/70",
    benefits: ["Anti-inflammatory", "Evens tone", "Adds a warm glow"],
    uses: ["Brightening pack", "Spot treatment", "Ubtan cleanser"],
    preparation: "Use a pinch (1/4 tsp) of Kasturi turmeric — it does not stain — mixed into curd, honey or besan.",
    bestFor: "Dull, uneven and blemish-prone skin",
    recipes: [
      { title: "Turmeric honey glow pack", steps: "1/4 tsp turmeric + 1 tsp raw honey. 10 minutes, twice a week." },
      { title: "Ubtan cleanse", steps: "1 tsp besan + pinch turmeric + milk. Massage 30 seconds and rinse." },
    ],
    storage: "Airtight, dark jar for up to a year. Mix fresh each time.",
  },
  {
    id: "rose-water",
    name: "Rose Water",
    emoji: "🌹",
    tint: "from-pink-200/70 to-rose-100/70",
    benefits: ["Balances pH", "Tones and refreshes", "Reduces heat and puffiness"],
    uses: ["Daily mist", "Pack liquid", "Under-eye compress"],
    preparation: "Simmer 1 cup fresh petals in 2 cups water on low until petals fade; cool and bottle.",
    bestFor: "All skin types",
    recipes: [
      { title: "Chilled tone mist", steps: "Spray on cleansed skin morning and evening." },
      { title: "Eye compress", steps: "Soak cotton pads, chill 10 minutes, rest on the eyes for 8 minutes." },
    ],
    storage: "Refrigerate up to 2 weeks in a spray bottle.",
  },
  {
    id: "multani-mitti",
    name: "Multani Mitti",
    emoji: "🪨",
    tint: "from-stone-200/70 to-amber-100/70",
    benefits: ["Absorbs excess oil", "Tightens pores", "Detoxifies"],
    uses: ["Oil-control mask", "Back and shoulder pack", "T-zone spot mask"],
    preparation: "1 tbsp clay + rose water to a smooth yoghurt texture. Never let it dry cracking-hard.",
    bestFor: "Oily, combination and congested skin",
    recipes: [
      { title: "Cooling clay mask", steps: "1 tbsp clay + 1 tsp cucumber juice. 10 minutes once a week." },
      { title: "T-zone mask", steps: "Apply only on the nose and forehead for 8 minutes." },
    ],
    storage: "Keep dry powder airtight; mix fresh each use.",
  },
  {
    id: "sandalwood",
    name: "Sandalwood",
    emoji: "🪵",
    tint: "from-orange-100/70 to-amber-200/70",
    benefits: ["Cools irritation", "Softens marks", "Refines texture"],
    uses: ["Calming pack", "Body glow paste", "Post-sun soother"],
    preparation: "1 tsp sandalwood powder + rose water to a smooth paste.",
    bestFor: "Sensitive, red and pigmented skin",
    recipes: [
      { title: "Sandal + rose calm pack", steps: "1 tsp sandalwood + 2 tsp rose water. 12 minutes twice a week." },
      { title: "Sandal milk pack", steps: "1 tsp sandalwood + 1 tsp raw milk for a bright, even tone." },
    ],
    storage: "Airtight jar away from moisture, up to a year.",
  },
  {
    id: "honey",
    name: "Honey",
    emoji: "🍯",
    tint: "from-yellow-200/70 to-orange-100/70",
    benefits: ["Humectant hydration", "Natural antibacterial", "Softens skin"],
    uses: ["Honey cleanse", "Mask base", "Lip mask"],
    preparation: "Use raw, unpasteurised honey. Warm slightly between palms for easier spreading.",
    bestFor: "Dry, dehydrated and breakout-prone skin",
    recipes: [
      { title: "One-ingredient mask", steps: "Pat a thin layer on damp skin, rest 15 minutes, rinse warm." },
      { title: "Honey + cinnamon spot dab", steps: "1 tsp honey + a pinch of cinnamon on pimples for 10 minutes." },
    ],
    storage: "Room temperature, sealed — honey does not spoil.",
  },
  {
    id: "curd",
    name: "Curd (Dahi)",
    emoji: "🥛",
    tint: "from-slate-100/70 to-blue-100/70",
    benefits: ["Gentle lactic exfoliation", "Brightens tan", "Soothes heat rash"],
    uses: ["Tan-removal pack", "Cooling mask", "Hair and scalp care"],
    preparation: "Use plain, unsweetened, fresh curd. Whisk smooth before applying.",
    bestFor: "Tanned, dull and normal skin",
    recipes: [
      { title: "Curd + besan tan pack", steps: "1 tbsp curd + 1 tbsp besan. 15 minutes, twice a week." },
      { title: "Curd swipe", steps: "Massage 1 tsp curd for 5 minutes, rinse cool." },
    ],
    storage: "Refrigerated and fresh; never reuse leftover mixed pack.",
  },
  {
    id: "besan",
    name: "Besan (Gram Flour)",
    emoji: "🌾",
    tint: "from-yellow-100/70 to-lime-100/70",
    benefits: ["Deep cleansing", "Mild exfoliation", "Removes tan"],
    uses: ["Ubtan", "Daily gentle cleanser", "Body polish"],
    preparation: "1 tbsp besan + milk, curd or rose water to a light paste.",
    bestFor: "All skin types (use curd for dry, rose water for oily)",
    recipes: [
      { title: "Classic ubtan", steps: "1 tbsp besan + pinch turmeric + 1 tsp curd. Massage, rest 8 minutes, rinse." },
      { title: "Body glow polish", steps: "3 tbsp besan + 1 tbsp curd on arms and legs before a shower." },
    ],
    storage: "Airtight, cool and dry for 3 months.",
  },
  {
    id: "rice-flour",
    name: "Rice Flour",
    emoji: "🍚",
    tint: "from-neutral-100/70 to-pink-100/70",
    benefits: ["Physical polish", "Blurs pores", "Softens rough patches"],
    uses: ["Weekly scrub", "Brightening pack", "Rice water toner"],
    preparation: "Grind rice fine, or soak rice 30 minutes and use the strained rice water.",
    bestFor: "Dull and rough skin — avoid on active acne",
    recipes: [
      { title: "Rice + honey scrub", steps: "1 tsp rice flour + 1 tsp honey. Circle gently 30 seconds, rinse." },
      { title: "Rice water toner", steps: "Pat strained rice water on skin, air dry, follow with aloe." },
    ],
    storage: "Powder 3 months airtight; rice water 2 days chilled.",
  },
  {
    id: "licorice",
    name: "Licorice (Mulethi)",
    emoji: "🌱",
    tint: "from-amber-100/70 to-emerald-100/70",
    benefits: ["Fades dark spots", "Calms inflammation", "Brightens under-eyes"],
    uses: ["Pigmentation pack", "Under-eye serum", "Spot corrector"],
    preparation: "1/2 tsp licorice powder mixed into aloe gel or rose water.",
    bestFor: "Pigmented, tanned and uneven skin",
    recipes: [
      { title: "Mulethi brightening pack", steps: "1/2 tsp licorice + 1 tsp aloe gel. 10 minutes, 3 times a week." },
      { title: "Under-eye blend", steps: "Pinch of licorice in 3 drops almond oil, tap gently at night." },
    ],
    storage: "Airtight jar, 6 months.",
  },
  {
    id: "amla",
    name: "Amla",
    emoji: "🫒",
    tint: "from-lime-200/70 to-green-100/70",
    benefits: ["Vitamin C for collagen", "Antioxidant protection", "Supports hair growth"],
    uses: ["Morning amla water", "Brightening pack", "Hair mask"],
    preparation: "1 tsp amla powder in warm water, or 30 ml fresh juice on an empty stomach.",
    bestFor: "Dull skin and glow-from-within routines",
    recipes: [
      { title: "Morning amla shot", steps: "30 ml amla juice + 100 ml water, first thing daily." },
      { title: "Amla + curd pack", steps: "1 tsp amla powder + 1 tbsp curd. 12 minutes weekly." },
    ],
    storage: "Juice refrigerated 3 days; powder 6 months airtight.",
  },
  {
    id: "saffron",
    name: "Saffron (Kesar)",
    emoji: "✨",
    tint: "from-orange-200/70 to-rose-100/70",
    benefits: ["Radiance boost", "Softens marks", "Evens complexion"],
    uses: ["Milk pack", "Kumkumadi-style oil", "Festive glow mask"],
    preparation: "Soak 4-5 strands in 1 tbsp raw milk for 20 minutes until it turns golden.",
    bestFor: "Dull, tired and uneven skin",
    recipes: [
      { title: "Saffron milk pack", steps: "Saffron-soaked milk patted on skin, 15 minutes twice a week." },
      { title: "Saffron night oil", steps: "3 strands in 1 tsp almond oil, rest 2 days, use 2 drops nightly." },
    ],
    storage: "Airtight, dark and dry; soaked milk must be used same day.",
  },
  {
    id: "tulsi",
    name: "Tulsi",
    emoji: "🍀",
    tint: "from-teal-200/70 to-green-100/70",
    benefits: ["Purifies", "Reduces breakouts", "Lowers stress when sipped"],
    uses: ["Tulsi tea", "Acne pack", "Steam"],
    preparation: "Steep 8 leaves in hot water 5 minutes for tea, or grind to a paste for masks.",
    bestFor: "Acne-prone and stressed skin",
    recipes: [
      { title: "Tulsi + neem acne pack", steps: "1 tsp tulsi paste + 1/2 tsp neem powder. 10 minutes twice a week." },
      { title: "Calming tulsi tea", steps: "One cup in the evening to soften stress-driven breakouts." },
    ],
    storage: "Fresh leaves 5 days chilled; dried leaves 6 months.",
  },
];

export type FaceYoga = {
  id: string;
  title: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate";
  benefits: string;
  steps: string[];
  emoji: string;
};

export const faceYogaLibrary: FaceYoga[] = [
  {
    id: "fy-glow-flow",
    title: "Full Face Yoga Flow",
    duration: "6 min",
    difficulty: "Beginner",
    benefits: "Wakes up circulation for an all-over natural flush.",
    emoji: "🧘‍♀️",
    steps: [
      "Warm palms and press over the whole face for 5 breaths.",
      "Fish face: suck cheeks in, hold 10 seconds — 5 reps.",
      "Cheek lifter: smile wide, lift with fingertips, hold 15 seconds — 3 reps.",
      "Finish with 20 upward sweeps from jaw to temple.",
    ],
  },
  {
    id: "fy-jawline",
    title: "Jawline Sculpt",
    duration: "5 min",
    difficulty: "Intermediate",
    benefits: "Defines the jaw and eases clenching tension.",
    emoji: "💎",
    steps: [
      "Chin tuck: press tongue to palate, hold 10 seconds — 5 reps.",
      "Chew motion with lips closed — 20 counts.",
      "Knuckle-glide along the jaw from chin to ear — 15 passes each side.",
      "Open the mouth into an O, slide the jaw side to side — 10 reps.",
    ],
  },
  {
    id: "fy-puffy-eyes",
    title: "Puffy Eye Lymph Massage",
    duration: "4 min",
    difficulty: "Beginner",
    benefits: "Drains morning puffiness and softens dark circles.",
    emoji: "👁️",
    steps: [
      "Tap under the eyes with ring fingers — 20 gentle taps.",
      "Slide from inner corner to temple with light pressure — 10 passes.",
      "Press the brow bone in 3 points, 5 seconds each.",
      "Cool the area with chilled rose water pads for 1 minute.",
    ],
  },
  {
    id: "fy-forehead",
    title: "Forehead Smoother",
    duration: "4 min",
    difficulty: "Beginner",
    benefits: "Releases screen-time tension and softens frown lines.",
    emoji: "🌸",
    steps: [
      "Press both brows and slide outward — 10 reps.",
      "Place palms on the forehead and sweep up to the hairline — 15 sweeps.",
      "Surprise brows: lift high, hold 10 seconds — 5 reps.",
      "Finish with zig-zag knuckle glides across the forehead — 10 passes.",
    ],
  },
  {
    id: "fy-neck",
    title: "Neck & Décolleté Stretch",
    duration: "5 min",
    difficulty: "Beginner",
    benefits: "Lengthens the neck and improves posture-related sagging.",
    emoji: "🦢",
    steps: [
      "Tilt the head back, kiss the ceiling — hold 10 seconds, 5 reps.",
      "Ear-to-shoulder stretch, 20 seconds each side.",
      "Upward strokes from collarbone to jaw with oiled hands — 20 strokes.",
      "Shoulder rolls back — 10 slow rounds.",
    ],
  },
  {
    id: "fy-smile-lines",
    title: "Smile Line Softener",
    duration: "4 min",
    difficulty: "Intermediate",
    benefits: "Plumps the mid-face and eases nasolabial creasing.",
    emoji: "😊",
    steps: [
      "Puff air and move it cheek to cheek — 10 passes.",
      "Smile with lips closed, press the corners in — hold 15 seconds, 3 reps.",
      "Circle the cheekbones outward with two fingers — 15 circles.",
      "Finish with a 30-second warm-palm press.",
    ],
  },
];

export const streakKinds = [
  { kind: "skincare", label: "Skincare", emoji: "🌿" },
  { kind: "water", label: "Water intake", emoji: "💧" },
  { kind: "faceyoga", label: "Face yoga", emoji: "🧘‍♀️" },
  { kind: "eating", label: "Healthy eating", emoji: "🥗" },
  { kind: "meditation", label: "Meditation", emoji: "🕯️" },
] as const;

export const badges = [
  { tier: "Bronze", points: 100, emoji: "🥉", note: "First week of natural care" },
  { tier: "Silver", points: 300, emoji: "🥈", note: "A month of consistency" },
  { tier: "Gold", points: 700, emoji: "🥇", note: "Glow habits locked in" },
  { tier: "Diamond", points: 1500, emoji: "💎", note: "Nature-first for life" },
] as const;

export function badgeFor(points: number) {
  return [...badges].reverse().find((badge) => points >= badge.points) ?? null;
}

export const reminderKinds = [
  { kind: "morning", label: "Morning routine", defaultTimes: ["07:30"] },
  { kind: "night", label: "Night routine", defaultTimes: ["22:00"] },
  { kind: "water", label: "Water", defaultTimes: ["09:00", "12:00", "15:00", "18:00", "21:00"] },
  { kind: "meals", label: "Meals", defaultTimes: ["08:00", "13:00", "20:00"] },
  { kind: "faceyoga", label: "Face yoga", defaultTimes: ["18:30"] },
  { kind: "meditation", label: "Meditation", defaultTimes: ["21:30"] },
  { kind: "scan", label: "Weekly skin scan", defaultTimes: ["10:00"] },
] as const;

export const waterMessages = [
  "💧 Drink water, your skin will thank you!",
  "🌸 Hydration is today's glow secret.",
  "✨ Every sip nourishes your skin.",
  "💚 One glass now — future you glows.",
];

export const nudgeMessages = [
  "✨ Small habits create beautiful skin.",
  "🌿 Nature heals slowly but beautifully.",
  "🌸 You are one step closer to glowing skin.",
  "💚 Love your skin every day.",
];

export const healthyRecipes = [
  { title: "Amla-mint glow shot", how: "30 ml amla juice + 5 mint leaves + 100 ml water, blended and strained." },
  { title: "Papaya curd bowl", how: "1 cup papaya + 3 tbsp curd + 1 tsp flaxseed + drizzle of honey." },
  { title: "Cucumber detox water", how: "5 cucumber slices + 4 mint leaves + lemon in 1 L water, infuse 2 hours." },
  { title: "Beet-carrot glow juice", how: "1 beet + 2 carrots + 1/2 apple + ginger, cold pressed." },
  { title: "Tulsi green tea", how: "Green tea + 6 tulsi leaves, steeped 4 minutes, sipped warm." },
];

/** Deterministic daily feed: 2 tips, 1 remedy, 1 face yoga, 1 recipe, 1 quote. */
export function dailyFeed() {
  return {
    tips: [pickForToday(dailyTips), pickForToday(dailyTips, 5)],
    remedy: pickForToday(remedies, 2),
    faceYoga: pickForToday(faceYogaLibrary, 1),
    recipe: pickForToday(healthyRecipes, 3),
    quote: pickForToday(quotes, 4),
  };
}