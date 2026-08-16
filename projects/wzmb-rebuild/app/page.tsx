import { CinematicBackground } from "@/components/three/CinematicBackground";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Differentiators } from "@/components/sections/Differentiators";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <CinematicBackground />
      <SmoothScrollProvider>
        <main className="relative">
          <Hero />
          <Problem />
          <Differentiators />
          <Services />
          <Pricing />
          <Process />
          <ContactCTA />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </>
  );
}
