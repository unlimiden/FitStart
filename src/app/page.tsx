import { HeroSection } from "@/components/sections/HeroSection";
import { ProgramShowcase } from "@/components/sections/ProgramShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { PersonalizedProgram } from "@/components/sections/PersonalizedProgram";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { CoachesSection } from "@/components/sections/CoachesSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProgramShowcase />
      <Testimonials />
      <CoachesSection />
      <PersonalizedProgram />
      <BlogTeaser />
    </>
  );
}
