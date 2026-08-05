/**
 * Sample in-app specialist directory.
 * Entries are illustrative profiles placed at small offsets around the user's
 * own coordinates so distances feel local; replace `doctorsDirectory` with a
 * live listings feed when one is available.
 */

export type DoctorReview = { name: string; rating: number; text: string };

export type Doctor = {
  id: string;
  name: string;
  photo: string;
  qualification: string;
  specialty: "Dermatologist" | "Gynecologist" | "Endocrinologist" | "Dietitian";
  focus: string;
  experienceYears: number;
  clinic: string;
  address: string;
  feeInr: number | null;
  phone: string;
  timings: string[];
  rating: number;
  reviewCount: number;
  languages: string[];
  about: string;
  education: string[];
  clinicPhotos: { emoji: string; caption: string }[];
  reviews: DoctorReview[];
  /** Degrees offset from the user's coordinates, used to derive a distance. */
  offset: { lat: number; lng: number };
};

function avatar(seed: string) {
  return `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=ffd5dc,d1f4e0,e0e8ff,fff3c4`;
}

export const doctorsDirectory: Doctor[] = [
  {
    id: "dr-aarohi-mehta",
    name: "Dr. Aarohi Mehta",
    photo: avatar("Aarohi Mehta"),
    qualification: "MBBS, MD (Dermatology)",
    specialty: "Dermatologist",
    focus: "Acne, pigmentation, sensitive skin",
    experienceYears: 12,
    clinic: "GlowCare Skin Clinic",
    address: "2nd Floor, Rosewood Plaza, Green Park",
    feeInr: 700,
    phone: "+911145678901",
    timings: ["Mon–Fri · 10:00 AM – 1:00 PM", "Mon–Sat · 5:00 PM – 8:00 PM"],
    rating: 4.8,
    reviewCount: 214,
    languages: ["English", "Hindi", "Marathi"],
    about:
      "Dr. Aarohi treats teenage and adult acne with a barrier-first philosophy and is comfortable pairing prescription care with gentle home routines.",
    education: [
      "MBBS — Grant Medical College",
      "MD Dermatology — PGIMER",
      "Fellowship in Cosmetic Dermatology",
    ],
    clinicPhotos: [
      { emoji: "🏥", caption: "Reception & waiting lounge" },
      { emoji: "🪞", caption: "Consultation room" },
      { emoji: "🧴", caption: "Procedure suite" },
    ],
    reviews: [
      { name: "Simran K.", rating: 5, text: "Explained my acne triggers patiently and never rushed me." },
      { name: "Riya P.", rating: 5, text: "My pigmentation faded in three months with a very simple routine." },
      { name: "Ananya S.", rating: 4, text: "Clinic runs slightly late in the evenings but the care is excellent." },
    ],
    offset: { lat: 0.012, lng: 0.008 },
  },
  {
    id: "dr-kavya-nair",
    name: "Dr. Kavya Nair",
    photo: avatar("Kavya Nair"),
    qualification: "MBBS, DDVL",
    specialty: "Dermatologist",
    focus: "Hair fall, eczema, teenage skin",
    experienceYears: 8,
    clinic: "Serene Skin & Hair Centre",
    address: "Shop 14, Lakeview Arcade, MG Road",
    feeInr: 600,
    phone: "+911145678902",
    timings: ["Tue–Sun · 11:00 AM – 2:00 PM", "Tue–Sat · 6:00 PM – 9:00 PM"],
    rating: 4.6,
    reviewCount: 138,
    languages: ["English", "Malayalam", "Hindi"],
    about:
      "Focused on hair and scalp health alongside skin, Dr. Kavya works closely with nutrition and sleep habits before recommending procedures.",
    education: ["MBBS — Government Medical College", "DDVL — Osmania Medical College"],
    clinicPhotos: [
      { emoji: "🌿", caption: "Calm waiting area" },
      { emoji: "💡", caption: "Trichoscopy room" },
    ],
    reviews: [
      { name: "Meher T.", rating: 5, text: "Finally someone who checked my vitamin levels before prescribing." },
      { name: "Divya R.", rating: 4, text: "Great with nervous teenagers." },
    ],
    offset: { lat: -0.017, lng: 0.014 },
  },
  {
    id: "dr-sneha-iyer",
    name: "Dr. Sneha Iyer",
    photo: avatar("Sneha Iyer"),
    qualification: "MBBS, MS (Obstetrics & Gynaecology)",
    specialty: "Gynecologist",
    focus: "PCOS, PCOD, irregular periods",
    experienceYears: 15,
    clinic: "Bloom Women's Health",
    address: "Level 3, Harmony Towers, Sector 9",
    feeInr: 850,
    phone: "+911145678903",
    timings: ["Mon–Fri · 9:30 AM – 12:30 PM", "Wed & Sat · 4:00 PM – 7:00 PM"],
    rating: 4.9,
    reviewCount: 402,
    languages: ["English", "Tamil", "Hindi"],
    about:
      "Dr. Sneha runs a dedicated PCOS clinic combining hormonal evaluation with movement, nutrition and stress coaching.",
    education: [
      "MBBS — Madras Medical College",
      "MS Obstetrics & Gynaecology — AIIMS",
      "Certification in Reproductive Endocrinology",
    ],
    clinicPhotos: [
      { emoji: "🌷", caption: "Women-only waiting lounge" },
      { emoji: "🩺", caption: "Examination room" },
      { emoji: "📊", caption: "Counselling & diet room" },
    ],
    reviews: [
      { name: "Nikita B.", rating: 5, text: "My cycles regularised in five months without harsh medication." },
      { name: "Fatima A.", rating: 5, text: "She explained PCOS clearly and never made me feel judged." },
      { name: "Pooja M.", rating: 4, text: "Appointments book out fast, so plan ahead." },
    ],
    offset: { lat: 0.021, lng: -0.011 },
  },
  {
    id: "dr-neelam-rao",
    name: "Dr. Neelam Rao",
    photo: avatar("Neelam Rao"),
    qualification: "MBBS, DGO",
    specialty: "Gynecologist",
    focus: "Adolescent gynaecology, PCOD, hormonal acne",
    experienceYears: 10,
    clinic: "Vatsalya Clinic",
    address: "Plot 22, Rose Garden Lane, Kothrud",
    feeInr: 550,
    phone: "+911145678904",
    timings: ["Mon–Sat · 10:00 AM – 1:00 PM", "Mon, Thu · 5:30 PM – 8:00 PM"],
    rating: 4.5,
    reviewCount: 96,
    languages: ["English", "Hindi", "Kannada"],
    about:
      "Dr. Neelam specialises in first consultations for teenagers and young adults navigating period irregularity and hormonal skin changes.",
    education: ["MBBS — BJ Medical College", "DGO — Sassoon Hospital"],
    clinicPhotos: [
      { emoji: "🏡", caption: "Home-style clinic entrance" },
      { emoji: "🌼", caption: "Consultation desk" },
    ],
    reviews: [
      { name: "Sara D.", rating: 5, text: "Very gentle with my 16-year-old sister." },
      { name: "Ira V.", rating: 4, text: "Affordable and honest about what tests are actually needed." },
    ],
    offset: { lat: -0.009, lng: -0.019 },
  },
  {
    id: "dr-rhea-kapoor",
    name: "Dr. Rhea Kapoor",
    photo: avatar("Rhea Kapoor"),
    qualification: "MBBS, MD (Endocrinology), DM",
    specialty: "Endocrinologist",
    focus: "Thyroid disorders, insulin resistance, diabetes",
    experienceYears: 14,
    clinic: "Endo & Metabolic Institute",
    address: "Wing B, Silverleaf Hospital, Civil Lines",
    feeInr: 900,
    phone: "+911145678905",
    timings: ["Mon–Fri · 9:00 AM – 12:00 PM", "Fri & Sat · 4:30 PM – 7:30 PM"],
    rating: 4.7,
    reviewCount: 271,
    languages: ["English", "Hindi", "Punjabi"],
    about:
      "Dr. Rhea manages hypothyroidism, PCOS-linked insulin resistance and type 2 diabetes with a strong focus on sustainable daily habits.",
    education: [
      "MBBS — Maulana Azad Medical College",
      "MD Internal Medicine — KEM Hospital",
      "DM Endocrinology — SGPGI",
    ],
    clinicPhotos: [
      { emoji: "🏥", caption: "Hospital wing entrance" },
      { emoji: "🧪", caption: "In-house lab" },
      { emoji: "🥗", caption: "Diet counselling room" },
    ],
    reviews: [
      { name: "Tanvi J.", rating: 5, text: "Adjusted my thyroid dose carefully and my skin dryness improved." },
      { name: "Harleen S.", rating: 5, text: "Very data-driven, shows you your own reports clearly." },
      { name: "Zoya H.", rating: 4, text: "Waiting time can be long in the morning slot." },
    ],
    offset: { lat: 0.028, lng: 0.019 },
  },
  {
    id: "dr-arun-verma",
    name: "Dr. Arun Verma",
    photo: avatar("Arun Verma"),
    qualification: "MBBS, MD (Medicine), Fellowship in Diabetology",
    specialty: "Endocrinologist",
    focus: "Thyroid, diabetes, weight & metabolic health",
    experienceYears: 18,
    clinic: "Metabolic Wellness Clinic",
    address: "1st Floor, Aster Complex, Station Road",
    feeInr: 750,
    phone: "+911145678906",
    timings: ["Mon–Sat · 8:30 AM – 11:30 AM", "Tue, Thu · 6:00 PM – 8:30 PM"],
    rating: 4.6,
    reviewCount: 183,
    languages: ["English", "Hindi"],
    about:
      "With nearly two decades in metabolic medicine, Dr. Arun works with young adults on early insulin resistance and thyroid imbalance.",
    education: ["MBBS — KGMU", "MD Medicine — LHMC", "Fellowship in Diabetology — RSSDI"],
    clinicPhotos: [
      { emoji: "🩻", caption: "Diagnostics corner" },
      { emoji: "🪑", caption: "Waiting area" },
    ],
    reviews: [
      { name: "Preeti L.", rating: 5, text: "Clear, practical advice about food timing." },
      { name: "Ayesha N.", rating: 4, text: "Straightforward and quick consultations." },
    ],
    offset: { lat: -0.024, lng: 0.006 },
  },
  {
    id: "dr-maya-fernandes",
    name: "Dr. Maya Fernandes",
    photo: avatar("Maya Fernandes"),
    qualification: "PhD Nutrition, RD",
    specialty: "Dietitian",
    focus: "Skin-focused nutrition, PCOS diets, gut health",
    experienceYears: 9,
    clinic: "Nourish Studio",
    address: "Unit 6, Palm Court, Beach Road",
    feeInr: 500,
    phone: "+911145678907",
    timings: ["Mon–Fri · 11:00 AM – 6:00 PM (by appointment)"],
    rating: 4.8,
    reviewCount: 121,
    languages: ["English", "Konkani", "Hindi"],
    about:
      "Dr. Maya designs low-glycaemic, home-cooked meal plans that complement natural skincare rather than replacing medical treatment.",
    education: ["BSc Nutrition — SNDT", "MSc Clinical Nutrition — Manipal", "PhD Nutrition Science"],
    clinicPhotos: [
      { emoji: "🥑", caption: "Consultation studio" },
      { emoji: "📋", caption: "Meal-planning desk" },
    ],
    reviews: [
      { name: "Kirti M.", rating: 5, text: "Plans use normal Indian home food, nothing expensive." },
      { name: "Naina G.", rating: 5, text: "My breakouts calmed once my sugar intake changed." },
    ],
    offset: { lat: 0.006, lng: -0.026 },
  },
];

export type Coords = { lat: number; lng: number };

function toRad(value: number) {
  return (value * Math.PI) / 180;
}

/** Great-circle distance in kilometres. */
export function distanceKm(a: Coords, b: Coords) {
  const earth = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * earth * Math.asin(Math.sqrt(h));
}

export function doctorCoords(doctor: Doctor, user: Coords): Coords {
  return { lat: user.lat + doctor.offset.lat, lng: user.lng + doctor.offset.lng };
}

/** Distance from the user, or a stable fallback when location is unavailable. */
export function doctorDistanceKm(doctor: Doctor, user: Coords | null) {
  if (!user) {
    return Math.round((Math.abs(doctor.offset.lat) + Math.abs(doctor.offset.lng)) * 111 * 10) / 10;
  }
  return Math.round(distanceKm(user, doctorCoords(doctor, user)) * 10) / 10;
}

export function doctorById(id: string) {
  return doctorsDirectory.find((item) => item.id === id) ?? null;
}

export const SPECIALTY_FILTERS = [
  { key: "Dermatologist", emoji: "🧑‍⚕️", note: "Acne, pigmentation, eczema, hair loss" },
  { key: "Gynecologist", emoji: "🌼", note: "PCOS, PCOD, periods, hormonal skin" },
  { key: "Endocrinologist", emoji: "🦋", note: "Thyroid, insulin resistance, diabetes" },
  { key: "Dietitian", emoji: "🥗", note: "Nutrition-led skin and gut support" },
] as const;

/** Suggests which specialties matter most for the user's declared conditions. */
export function suggestedSpecialties(conditions: string[] | null | undefined) {
  const list = conditions ?? [];
  const out = new Set<string>(["Dermatologist"]);
  if (list.some((item) => item.toUpperCase().includes("PCO"))) out.add("Gynecologist");
  if (list.some((item) => item.toLowerCase().includes("thyroid"))) out.add("Endocrinologist");
  if (list.some((item) => item.toLowerCase().includes("diabet"))) out.add("Endocrinologist");
  if (list.some((item) => item.toLowerCase().includes("deficiency"))) out.add("Dietitian");
  return [...out];
}

export function mapsDirectionsUrl(doctor: Doctor, user: Coords | null) {
  const query = user
    ? `${doctorCoords(doctor, user).lat},${doctorCoords(doctor, user).lng}`
    : `${doctor.clinic} ${doctor.address}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}
