import { QueryClient, isServer } from "@tanstack/react-query";
import { DEFAULT_QUERY_STALE_TIME_MS } from "@/lib/constants";

/**
 * Creates a new QueryClient with sensible defaults for a SaaS dashboard:
 * short-lived caching on the client, and a fresh instance per request
 * on the server so users never share cached data.
 */
function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_QUERY_STALE_TIME_MS,
        refetchOnWindowFocus: false,
        retry: 1,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/**
 * Returns a QueryClient instance appropriate for the current environment.
 * On the server, a new client is created per call to avoid cross-request
 * state leakage. In the browser, a singleton is reused across renders.
 */
export function getQueryClient() {
  if (isServer) {
    return makeQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }

  return browserQueryClient;
}
