import { createBrowserClient } from "@supabase/ssr";

import {
  isSupabaseConfigured,
  supabaseKey,
  supabaseUrl,
} from "@/lib/supabase/env";

/**
 * Creates a Supabase client for use in Client Components. Safe to call
 * multiple times — `createBrowserClient` reuses a single underlying
 * instance per browser tab.
 *
 * Returns `null` when Supabase hasn't been configured yet, so callers can
 * show a helpful message instead of crashing.
 */
export function createClient() {
  if (!isSupabaseConfigured) {
    return null;
  }

  return createBrowserClient(supabaseUrl!, supabaseKey!);
}
