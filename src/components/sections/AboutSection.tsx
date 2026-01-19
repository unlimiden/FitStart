import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const aboutImage = PlaceHolderImages.find((img) => img.id === "hero-background");

export function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">About FitStart</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              FitStart was born from a simple idea: fitness should be accessible, personalized, and motivating for everyone. We believe that the journey to a healthier lifestyle is unique for each individual, and the right guidance can make all the difference.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our team of certified trainers, nutritionists, and AI experts have come together to create a platform that understands your needs. We combine cutting-edge technology with proven fitness principles to deliver workout plans and guidance that evolve with you.
            </p>
            <p className="mt-4 text-muted-foreground">
              Whether you're just starting out or you're a seasoned athlete, FitStart is your partner in achieving your peak potential. Join our community and let's forge your path to fitness, together.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt="Team working out"
                fill
                className="object-cover"
                data-ai-hint="fitness team"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
