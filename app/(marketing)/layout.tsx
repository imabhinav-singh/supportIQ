import { Navbar } from "@/components/shared/navbar";
import { SkipToContent } from "@/components/shared/skip-to-content";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SkipToContent />
      <Navbar />
      <main id="main-content" className="container py-8">
        {children}
      </main>
    </>
  );
}
