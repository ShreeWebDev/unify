import { AnimatedSection } from "@/components/animated-section";
import { Cta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { ServicesOverview } from "@/components/sections/services-overview";
import { Technologies } from "@/components/sections/technologies";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";


export default function Home() {
  return (
    <>
      <Hero />
      <AnimatedSection>
        <ServicesOverview />
      </AnimatedSection>
       <AnimatedSection>
        <Technologies />
      </AnimatedSection>
      <AnimatedSection>
        <WhyUs />
      </AnimatedSection>
      <AnimatedSection>
        <Stats />
      </AnimatedSection>
      <AnimatedSection>
        <Testimonials />
      </AnimatedSection>
      <AnimatedSection>
        <Cta />
      </AnimatedSection>
    </>
  );
}
