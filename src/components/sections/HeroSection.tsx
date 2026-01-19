import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const heroImage = PlaceHolderImages.find((img) => img.id === "hero-background");

export function HeroSection() {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight drop-shadow-md">
          Forge Your Path to Peak Fitness
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/90 drop-shadow-sm">
          Unlock your potential with personalized workout plans, expert advice, and a community that inspires. Your journey to a healthier lifestyle starts now.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild size="lg" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }} className="font-bold transition-transform hover:scale-105">
            <Link href="#ai-trainer">Get Your Free Plan</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
