import { LenisProvider } from "@/components/LenisProvider";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { Philosophy } from "@/components/sections/Philosophy";
import { Specialties } from "@/components/sections/Specialties";
import { Technology } from "@/components/sections/Technology";
import { Expert } from "@/components/sections/Expert";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <LenisProvider>
      <main className="flex-1">
        <Navbar />
        <Hero />
        <SocialProof />
        <Philosophy />
        <Specialties />
        <Technology />
        <Expert />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </LenisProvider>
  );
}
