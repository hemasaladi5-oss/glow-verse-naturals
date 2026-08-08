/**
 * Provider-API integration layer (server-only).
 *
 * This module is where a real healthcare / places directory API gets plugged
 * in. Nothing here fabricates doctor data: if no provider key is configured
 * we return `configured: false` with a human-readable reason instead of
 * inventing profiles.
 *
 * To go live, implement `fetchProvidersFromApi` below using whichever
 * provider you choose (e.g. Google Places API, Practo-style healthcare
 * directory API, a government health facility registry, etc.) and set the
 * matching API key as an environment variable:
 *   - HEALTHCARE_API_KEY (preferred: a dedicated doctor/clinic directory API)
 *   - PLACES_API_KEY (fallback: a general places/maps search API)
 */

export type ProviderSpecialty =
  | "dermatologist"
  | "gynecologist"
  | "endocrinologist"
  | "dietitian"
  | "ayurveda";

export type ProviderSearchInput = {
  lat?: number;
  lng?: number;
  query?: string;
  specialty?: ProviderSpecialty | undefined;
};

export type ProviderDoctor = {
  id: string;
  name: string;
  photo?: string;
  specialty: ProviderSpecialty;
  qualification?: string;
  experienceYears?: number;
  clinic?: string;
  address?: string;
  lat?: number;
  lng?: number;
  distanceKm?: number;
  rating?: number;
  reviewCount?: number;
  feeInr?: number;
  timings?: string[];
  phone?: string;
  about?: string;
  education?: string[];
  languages?: string[];
};

export type ProviderSearchResult =
  | { configured: true; doctors: ProviderDoctor[] }
  | { configured: false; reason: string; doctors: [] };

function getConfiguredApiKey(): { key: string; source: "HEALTHCARE_API_KEY" | "PLACES_API_KEY" } | null {
  const healthcareKey = process.env["HEALTHCARE_API_KEY"];
  if (healthcareKey) return { key: healthcareKey, source: "HEALTHCARE_API_KEY" };
  const placesKey = process.env["PLACES_API_KEY"];
  if (placesKey) return { key: placesKey, source: "PLACES_API_KEY" };
  return null;
}

/**
 * Plug a real provider in here. Given an API key and search input, return
 * normalised ProviderDoctor records. Never return fabricated/sample data —
 * only what the upstream API actually returns.
 */
async function fetchProvidersFromApi(
  _apiKey: string,
  _input: ProviderSearchInput,
): Promise<ProviderDoctor[]> {
  // TODO: implement the real HTTP call to your chosen healthcare/places API
  // and map its response shape into ProviderDoctor[].
  return [];
}

export async function searchProvidersServer(
  input: ProviderSearchInput,
): Promise<ProviderSearchResult> {
  const configured = getConfiguredApiKey();
  if (!configured) {
    return {
      configured: false,
      reason:
        "No healthcare directory API is connected yet (set HEALTHCARE_API_KEY or PLACES_API_KEY).",
      doctors: [],
    };
  }

  if (!input.query && (input.lat == null || input.lng == null)) {
    return {
      configured: false,
      reason: "Provide coordinates or a search query (city / area / PIN code).",
      doctors: [],
    };
  }

  const doctors = await fetchProvidersFromApi(configured.key, input);
  return { configured: true, doctors };
}

export function fetchProviderByIdServer(id: string): Promise<ProviderDoctor | null> {
  // A real implementation would call the provider's "get details" endpoint.
  void id;
  return Promise.resolve(null);
}
