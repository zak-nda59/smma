import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Method } from "@/components/sections/Method";
import { Services } from "@/components/sections/Services";
import { VisualStrip } from "@/components/sections/VisualStrip";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { WhyUs } from "@/components/sections/WhyUs";
import { Offer } from "@/components/sections/Offer";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Method />
        <Services />
        <VisualStrip />
        <BeforeAfter />
        <WhyUs />
        <Offer />
        <CTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
