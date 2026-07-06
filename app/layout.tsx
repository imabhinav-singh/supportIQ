import type { Metadata } from "next";

import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { Providers } from "@/app/providers";

// Self-hosted variable font — bundled at build time, no runtime or
// build-time dependency on an external font CDN.
import "@fontsource-variable/inter";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Dark mode is the default look for this design system. Swap the
    // "dark" class for "light" (see styles/globals.css) once a theme
    // toggle is wired up.
    //
    // Route groups own their own chrome: (marketing) renders the top
    // Navbar, (dashboard) renders the enterprise sidebar shell.
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
