/** Premium face yoga workout library: exercises, timed steps and voice cues. */

export type FaceRegion =
  | "jaw"
  | "chin"
  | "eyes"
  | "cheeks"
  | "smile"
  | "forehead"
  | "neck"
  | "lymph"
  | "full";

export type FaceYogaStep = {
  text: string;
  seconds: number;
};

/**
 * Media is data-driven so a static animated SVG today can be swapped for a
 * Lottie file or an AI-generated instructional video later without touching UI.
 */
export type FaceYogaMediaSource =
  | { kind: "svg" }
  | { kind: "lottie"; src: string }
  | { kind: "video"; src: string; poster?: string };

export type FaceYogaExercise = {
  id: string;
  title: string;
  emoji: string;
  region: FaceRegion;
  muscles: string;
  benefits: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  points: number;
  tint: string;
  media: FaceYogaMediaSource;
  steps: FaceYogaStep[];
};

export const faceYogaWorkout: FaceYogaExercise[] = [
  {
    id: "fy-jawline-lift",
    title: "Jawline Lift",
    emoji: "💎",
    region: "jaw",
    muscles: "Masseter · platysma · digastric",
    benefits: ["Sharper jaw definition", "Releases clenching tension", "Lifts the lower face"],
    difficulty: "Intermediate",
    points: 8,
    tint: "from-rose-200/70 to-pink-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Sit tall, oil your hands, and press warm palms along the jaw to warm up.", seconds: 20 },
      { text: "Press the tongue to the roof of your mouth, tuck the chin gently. Hold.", seconds: 30 },
      { text: "Chew slowly with lips closed — 20 controlled counts.", seconds: 30 },
      { text: "Knuckle-glide from chin to ear along the jawline, both sides.", seconds: 40 },
      { text: "Open into a soft O, slide the jaw side to side — 10 slow reps.", seconds: 30 },
      { text: "Finish with 10 upward sweeps from jaw to temple. Breathe out.", seconds: 20 },
    ],
  },
  {
    id: "fy-double-chin",
    title: "Double Chin Reduction",
    emoji: "🌙",
    region: "chin",
    muscles: "Platysma · suprahyoid · sternocleidomastoid",
    benefits: ["Tones under the chin", "Improves neck posture", "Reduces submental softness"],
    difficulty: "Intermediate",
    points: 8,
    tint: "from-violet-200/70 to-lavender-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Look straight ahead, shoulders down. Reset your posture.", seconds: 15 },
      { text: "Tilt the head back and 'kiss the ceiling' — hold, then release.", seconds: 30 },
      { text: "Push the lower lip up over the top lip, hold and feel the pull.", seconds: 25 },
      { text: "Tongue press: push the tongue hard to the palate, swallow slowly — 8 reps.", seconds: 35 },
      { text: "Back-hand tap under the chin, light and quick — 30 taps.", seconds: 25 },
      { text: "Long exhale, roll the shoulders back twice.", seconds: 15 },
    ],
  },
  {
    id: "fy-puffy-eye-massage",
    title: "Puffy Eye Massage",
    emoji: "👁️",
    region: "eyes",
    muscles: "Orbicularis oculi · periorbital lymph",
    benefits: ["Drains morning puffiness", "Softens dark circles", "Brightens tired eyes"],
    difficulty: "Beginner",
    points: 6,
    tint: "from-sky-200/70 to-cyan-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Add a drop of almond oil or aloe gel to your ring fingers.", seconds: 15 },
      { text: "Tap gently under the eyes, inner to outer corner — 20 taps.", seconds: 30 },
      { text: "Slide from the inner corner out to the temple with feather pressure.", seconds: 30 },
      { text: "Press three points along the brow bone, 5 seconds each.", seconds: 25 },
      { text: "Close the eyes, cup with warm palms and breathe slowly.", seconds: 20 },
    ],
  },
  {
    id: "fy-cheek-lift",
    title: "Cheek Lift",
    emoji: "🍑",
    region: "cheeks",
    muscles: "Zygomaticus major & minor · buccinator",
    benefits: ["Lifts flat cheeks", "Adds natural mid-face volume", "Boosts a healthy flush"],
    difficulty: "Beginner",
    points: 6,
    tint: "from-amber-200/70 to-rose-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Smile wide with lips closed, place fingertips on the cheekbones.", seconds: 20 },
      { text: "Lift the cheeks upward against light finger resistance. Hold.", seconds: 30 },
      { text: "Fish face: suck the cheeks in and try to smile — 5 holds.", seconds: 35 },
      { text: "Puff air and roll it cheek to cheek — 10 passes.", seconds: 25 },
      { text: "Circle the cheekbones outward with two fingers — 15 circles.", seconds: 25 },
    ],
  },
  {
    id: "fy-smile-line-massage",
    title: "Smile Line Massage",
    emoji: "😊",
    region: "smile",
    muscles: "Levator labii · orbicularis oris",
    benefits: ["Softens nasolabial creasing", "Plumps the mid-face", "Relaxes tight lip muscles"],
    difficulty: "Intermediate",
    points: 7,
    tint: "from-pink-200/70 to-orange-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Warm a little coconut or almond oil between the palms.", seconds: 15 },
      { text: "Press index fingers into the smile lines and hold steady pressure.", seconds: 25 },
      { text: "Small upward circles along each fold — 15 circles per side.", seconds: 35 },
      { text: "Say 'O' then 'E' with exaggerated shape — 10 slow reps.", seconds: 30 },
      { text: "Sweep from the corners of the mouth up to the temples — 10 passes.", seconds: 25 },
    ],
  },
  {
    id: "fy-forehead-relax",
    title: "Forehead Relaxation",
    emoji: "🌸",
    region: "forehead",
    muscles: "Frontalis · corrugator · temporalis",
    benefits: ["Releases screen-time tension", "Softens frown lines", "Calms headaches"],
    difficulty: "Beginner",
    points: 6,
    tint: "from-lime-200/70 to-emerald-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Place both palms on the forehead and breathe in slowly.", seconds: 15 },
      { text: "Press the brows and slide outward to the temples — 10 reps.", seconds: 30 },
      { text: "Sweep palms up to the hairline, alternating hands — 15 sweeps.", seconds: 30 },
      { text: "Surprise brows: lift high with eyes soft — 5 holds.", seconds: 25 },
      { text: "Zig-zag knuckle glides across the forehead — 10 passes.", seconds: 25 },
    ],
  },
  {
    id: "fy-neck-stretch",
    title: "Neck Stretch",
    emoji: "🦢",
    region: "neck",
    muscles: "Sternocleidomastoid · trapezius · platysma",
    benefits: ["Lengthens the neck", "Improves posture-linked sagging", "Frees lymph flow"],
    difficulty: "Beginner",
    points: 6,
    tint: "from-teal-200/70 to-sky-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Sit tall, drop the shoulders away from the ears.", seconds: 15 },
      { text: "Ear to shoulder — hold on the right, breathe slowly.", seconds: 25 },
      { text: "Ear to shoulder — hold on the left, breathe slowly.", seconds: 25 },
      { text: "Turn the chin over each shoulder and hold — 2 reps per side.", seconds: 30 },
      { text: "Upward strokes from collarbone to jaw with oiled hands — 20 strokes.", seconds: 30 },
    ],
  },
  {
    id: "fy-lymphatic-massage",
    title: "Face Lymphatic Massage",
    emoji: "💧",
    region: "lymph",
    muscles: "Facial lymphatic pathways · parotid & cervical nodes",
    benefits: ["De-puffs the whole face", "Clears fluid and dullness", "Leaves a natural sculpt"],
    difficulty: "Beginner",
    points: 7,
    tint: "from-cyan-200/70 to-blue-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Pump the hollows above the collarbones with two fingers — 10 pumps.", seconds: 25 },
      { text: "Sweep from the centre of the chin out to the ears — 10 passes.", seconds: 30 },
      { text: "Sweep from the nose out along the cheekbones to the ears — 10 passes.", seconds: 30 },
      { text: "Slide from the brow out to the temples, then down to the neck.", seconds: 30 },
      { text: "Finish with long neck drains, ear to collarbone — 10 strokes.", seconds: 25 },
    ],
  },
  {
    id: "fy-full-routine",
    title: "Full Face Yoga Routine",
    emoji: "🧘‍♀️",
    region: "full",
    muscles: "Whole face, jaw and neck",
    benefits: ["All-over natural flush", "Full-face tone in one flow", "Deeply relaxing finish"],
    difficulty: "Advanced",
    points: 12,
    tint: "from-fuchsia-200/70 to-rose-100/60",
    media: { kind: "svg" },
    steps: [
      { text: "Warm palms, press over the whole face for 5 slow breaths.", seconds: 25 },
      { text: "Forehead: brow press and outward slides — 10 reps.", seconds: 30 },
      { text: "Eyes: gentle under-eye taps and temple sweeps.", seconds: 30 },
      { text: "Cheeks: smile-hold lift with fingertip resistance — 3 holds.", seconds: 35 },
      { text: "Jaw: chin tuck plus knuckle glides to the ears.", seconds: 35 },
      { text: "Neck: kiss-the-ceiling hold, then ear-to-shoulder both sides.", seconds: 35 },
      { text: "Lymph drain: jaw to ear, cheek to ear, neck to collarbone.", seconds: 35 },
      { text: "Close the eyes, cup the face and take 5 deep glow breaths.", seconds: 25 },
    ],
  },
];

export function exerciseById(id: string) {
  return faceYogaWorkout.find((item) => item.id === id) ?? null;
}

export function exerciseSeconds(exercise: FaceYogaExercise) {
  return exercise.steps.reduce((total, step) => total + step.seconds, 0);
}

export function durationLabel(seconds: number) {
  const minutes = Math.round(seconds / 60);
  return `${Math.max(1, minutes)} min`;
}

export function nextExerciseId(id: string) {
  const index = faceYogaWorkout.findIndex((item) => item.id === id);
  if (index < 0 || index === faceYogaWorkout.length - 1) return null;
  return faceYogaWorkout[index + 1]!.id;
}

export function taskKeyFor(id: string, day: string) {
  return `fy:${day}:${id}`;
}
