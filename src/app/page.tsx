import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProgramShowcase } from "@/components/sections/ProgramShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { PersonalizedProgram } from "@/components/sections/PersonalizedProgram";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProgramShowcase />
        <Testimonials />
        <PersonalizedProgram />
        <BlogTeaser />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
