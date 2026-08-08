import { createServerFn } from "@tanstack/react-start";

import {
  fetchProviderByIdServer,
  searchProvidersServer,
  type ProviderSearchInput,
  type ProviderSearchResult,
} from "@/lib/providers.server";

/**
 * Client-safe entry point for searching real-world doctor/clinic providers.
 * Accepts either coordinates ({ lat, lng }) or a free-text query (city /
 * area / PIN code), plus an optional specialty filter.
 */
export const searchProviders = createServerFn({ method: "POST" })
  .validator((input: ProviderSearchInput) => input)
  .handler(async ({ data }): Promise<ProviderSearchResult> => {
    return searchProvidersServer(data);
  });

export const fetchProviderById = createServerFn({ method: "GET" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    return fetchProviderByIdServer(data.id);
  });
