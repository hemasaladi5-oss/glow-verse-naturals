/**
 * Specialty metadata/copy and distance helpers for the doctor discovery
 * pages. This file intentionally holds no sample/fabricated doctor records —
 * real listings come from src/lib/providers.functions.ts.
 */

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

export const SPECIALTY_FILTERS = [
  { key: "dermatologist", label: "Dermatologist", emoji: "🧑‍⚕️", note: "Acne, pigmentation, eczema, hair loss" },
  { key: "gynecologist", label: "Gynecologist", emoji: "🌼", note: "PCOS, PCOD, periods, hormonal skin" },
  { key: "endocrinologist", label: "Endocrinologist", emoji: "🦋", note: "Thyroid, insulin resistance, diabetes" },
  { key: "dietitian", label: "Dietitian", emoji: "🥗", note: "Nutrition-led skin and gut support" },
  { key: "ayurveda", label: "Ayurveda", emoji: "🌿", note: "Holistic & herbal care" },
] as const;

export type SpecialtyKey = (typeof SPECIALTY_FILTERS)[number]["key"];

/** Suggests which specialties matter most for the user's declared conditions. */
export function suggestedSpecialties(conditions: string[] | null | undefined): SpecialtyKey[] {
  const list = conditions ?? [];
  const out = new Set<SpecialtyKey>(["dermatologist"]);
  if (list.some((item) => item.toUpperCase().includes("PCO"))) out.add("gynecologist");
  if (list.some((item) => item.toLowerCase().includes("thyroid"))) out.add("endocrinologist");
  if (list.some((item) => item.toLowerCase().includes("diabet"))) out.add("endocrinologist");
  if (list.some((item) => item.toLowerCase().includes("deficiency"))) out.add("dietitian");
  return [...out];
}

/** Guidance copy for which specialty to see for a given concern. */
export const SPECIALTY_GUIDANCE: { concern: string; specialty: SpecialtyKey }[] = [
  { concern: "Skin concerns (acne, pigmentation, rashes)", specialty: "dermatologist" },
  { concern: "PCOS / PCOD / irregular periods", specialty: "gynecologist" },
  { concern: "Thyroid imbalance", specialty: "endocrinologist" },
];

export function mapsDirectionsUrl(destination: { lat?: number; lng?: number; address?: string; clinic?: string }) {
  const query =
    destination.lat != null && destination.lng != null
      ? `${destination.lat},${destination.lng}`
      : `${destination.clinic ?? ""} ${destination.address ?? ""}`.trim();
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}
