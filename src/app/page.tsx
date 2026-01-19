import { HeroSection } from "@/components/sections/HeroSection";
import { ProgramShowcase } from "@/components/sections/ProgramShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { PersonalizedProgram } from "@/components/sections/PersonalizedProgram";
import { BlogTeaser } from "@/components/sections/BlogTeaser";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProgramShowcase />
      <Testimonials />
      <PersonalizedProgram />
      <BlogTeaser />
    </>
  );
}
