export const APP_NAME = "SaaS App";

export const APP_DESCRIPTION =
  "A production-ready SaaS dashboard built with Next.js 15.";

/** Base URL for the API. Overridable per-environment. */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

/** Default stale time for React Query caches, in milliseconds. */
export const DEFAULT_QUERY_STALE_TIME_MS = 60 * 1000;

export const CURRENCY = "USD";
