import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { VisualDemo } from "@/components/VisualDemo";
import { Features } from "@/components/Features";
import { Stats } from "@/components/Stats";
import { UseCases } from "@/components/UseCases";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Problem />
        <VisualDemo />
        <Features />
        <Stats />
        <UseCases />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />

      {/* Bottom blur effect */}
      <div className="fixed bottom-0 left-0 right-0 h-6 pointer-events-none z-40">
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-white/10 to-transparent dark:from-[#111827]/20 dark:via-[#111827]/10 dark:to-transparent backdrop-blur-md"></div>
      </div>
    </>
  );
}
