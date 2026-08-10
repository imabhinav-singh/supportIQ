"use client";

import * as React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import dynamic from "next/dynamic";

import { AuthProvider } from "@/features/auth";
import { getQueryClient } from "@/lib/query-client";

// Devtools are dev-only and fairly heavy — code-split them out of the
// production bundle entirely instead of shipping (and merely hiding) them.
const ReactQueryDevtools =
  process.env.NODE_ENV === "development"
    ? dynamic(() =>
        import("@tanstack/react-query-devtools").then(
          (mod) => mod.ReactQueryDevtools,
        ),
      )
    : () => null;

export function Providers({ children }: { children: React.ReactNode }) {
  // useState ensures the client is stable across re-renders while still
  // being created lazily on the client.
  const [queryClient] = React.useState(() => getQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
