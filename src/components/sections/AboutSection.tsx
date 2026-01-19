import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const aboutImage = PlaceHolderImages.find((img) => img.id === "about-main");
const team = [
  {
    id: "team-member-1",
    name: "John Carter",
    role: "Founder & Head Coach",
    bio: "With over 15 years in the fitness industry, John's passion is helping people unlock their true potential through strength and functional training."
  },
  {
    id: "team-member-2",
    name: "Michelle Rodriguez",
    role: "Lead Nutritionist",
    bio: "Michelle believes that a healthy diet is the foundation of a great life. She specializes in creating sustainable, delicious eating plans."
  },
  {
    id: "team-member-3",
    name: "Alex Chen",
    role: "Yoga & Mindfulness Instructor",
    bio: "Alex brings a holistic approach to fitness, combining the physical practice of yoga with mindfulness techniques to improve overall well-being."
  }
];
const teamImages = PlaceHolderImages.filter(img => team.some(t => t.id === img.id));

const ourValues = [
  "Personalization: Tailored plans that fit your unique body and goals.",
  "Science-Backed: Methods rooted in the latest exercise and nutrition science.",
  "Community: A supportive network to keep you motivated and accountable.",
  "Holistic Health: We care for your physical and mental well-being.",
  "Accessibility: Fitness for everyone, regardless of starting point or lifestyle.",
];


export function AboutSection() {
  return (
    <>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">About FitStart</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                FitStart was born from a simple idea: fitness should be accessible, personalized, and motivating for everyone. We believe that the journey to a healthier lifestyle is unique for each individual, and the right guidance can make all the difference.
              </p>
              <p className="mt-4 text-muted-foreground">
                Our team of certified trainers, nutritionists, and AI experts have come together to create a platform that understands you. We combine cutting-edge technology with proven fitness principles to deliver workout plans and guidance that evolve with you.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Our Mission & Values</h2>
                <p className="mt-4 text-muted-foreground">Our mission is to empower you to take control of your health and build a sustainable, active lifestyle you love. We're committed to providing the tools, knowledge, and support you need to succeed, every step of the way.</p>
                 <ul className="mt-6 space-y-4">
                {ourValues.map((value) => (
                    <li key={value} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{value}</span>
                    </li>
                ))}
                </ul>
            </div>
            <div className="text-center p-8 bg-background rounded-lg shadow-inner">
                <h3 className="text-2xl font-bold text-primary">Our Vision</h3>
                <p className="mt-4 text-lg text-muted-foreground italic">"To create a world where everyone has the opportunity and inspiration to live their healthiest, most vibrant life."</p>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Meet Our Team</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The passionate experts dedicated to your success.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => {
              const image = teamImages.find(img => img.id === member.id);
              return (
                <Card key={member.name} className="flex flex-col text-center items-center overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  {image && (
                      <div className="relative h-56 w-full">
                        <Image
                          src={image.imageUrl}
                          alt={`Portrait of ${member.name}`}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                  )}
                  <CardHeader className="w-full">
                    <CardTitle>{member.name}</CardTitle>
                    <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
