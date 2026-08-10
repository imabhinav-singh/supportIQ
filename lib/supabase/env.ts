/**
 * Reads Supabase connection details from the environment.
 *
 * This project ships without real Supabase credentials — you provide your
 * own (see `.env.example`). Every call site checks `isSupabaseConfigured`
 * before touching Supabase so the app still runs (marketing pages, the
 * design system, etc.) before you've plugged in a project, and so auth
 * failures show a clear message instead of a crash.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

// Supabase is migrating from "anon key" to "publishable key" naming (both
// are the same kind of value — safe to expose in the browser). Either one
// can be pasted into NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const SUPABASE_NOT_CONFIGURED_MESSAGE =
  "Authentication isn't configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to your .env file.";
