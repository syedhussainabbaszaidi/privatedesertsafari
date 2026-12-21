import "../design-system.css";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCTA } from "@/components/layout/StickyCTA";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

export default function RedesignLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <div className="flex min-h-dvh flex-col bg-ivory text-ink">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCTA />
        <WhatsAppFloat />
      </div>
    </MotionProvider>
  );
}
