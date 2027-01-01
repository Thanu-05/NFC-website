import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { RevealObserver } from "@/components/ui/RevealObserver";

/** Header, footer and shared state for the Onxcard website. Customer profiles don't use it. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Providers>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </Providers>
      <RevealObserver />
    </>
  );
}
