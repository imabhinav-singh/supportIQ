"use client";

import * as React from "react";
import { Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { SUPABASE_NOT_CONFIGURED_MESSAGE } from "@/lib/supabase/env";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.82-.07-1.6-.2-2.36H12v4.51h6.47a5.7 5.7 0 0 1-2.43 3.6v2.9h3.86c2.26-2.08 3.59-5.13 3.59-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.86-2.9c-1.07.71-2.44 1.14-4.07 1.14-3.13 0-5.78-2.11-6.73-4.96H1.28v3.02A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.38a7.2 7.2 0 0 1 0-4.76V6.6H1.28a12 12 0 0 0 0 10.8l3.99-3.02Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.28 6.6l3.99 3.02C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

interface OAuthButtonsProps {
  onError: (message: string) => void;
  redirectTo?: string;
}

export function OAuthButtons({ onError, redirectTo }: OAuthButtonsProps) {
  const [pendingProvider, setPendingProvider] = React.useState<
    "google" | "github" | null
  >(null);

  async function handleOAuth(provider: "google" | "github") {
    const supabase = createClient();
    if (!supabase) {
      onError(SUPABASE_NOT_CONFIGURED_MESSAGE);
      return;
    }

    setPendingProvider(provider);
    const params = redirectTo ? `?next=${encodeURIComponent(redirectTo)}` : "";

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback${params}`,
      },
    });

    if (error) {
      onError(error.message);
      setPendingProvider(null);
    }
    // On success, Supabase redirects the browser away — no further
    // client-side state change needed here.
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <Button
        type="button"
        variant="outline"
        disabled={pendingProvider !== null}
        onClick={() => handleOAuth("google")}
        className="gap-2"
      >
        <GoogleIcon />
        {pendingProvider === "google" ? "Redirecting…" : "Google"}
      </Button>
      <Button
        type="button"
        variant="outline"
        disabled={pendingProvider !== null}
        onClick={() => handleOAuth("github")}
        className="gap-2"
      >
        <Github className="size-4" />
        {pendingProvider === "github" ? "Redirecting…" : "GitHub"}
      </Button>
    </div>
  );
}
