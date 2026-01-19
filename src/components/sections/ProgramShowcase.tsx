import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Dumbbell, HeartPulse, Bike } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const programs = [
  {
    id: "program-muscle-gain",
    title: "Muscle Gain",
    description: "Bulking up? Our muscle gain program focuses on strength training and proper nutrition to help you build mass.",
    icon: <Dumbbell className="w-8 h-8 text-primary" />,
  },
  {
    id: "program-weight-loss",
    title: "Weight Loss",
    description: "Shed pounds with our effective weight loss program, combining cardio and diet plans for optimal results.",
    icon: <HeartPulse className="w-8 h-8 text-primary" />,
  },
  {
    id: "program-cardio",
    title: "Cardio Fitness",
    description: "Improve your endurance and heart health with a variety of cardio exercises designed to keep you moving.",
    icon: <Bike className="w-8 h-8 text-primary" />,
  },
];

const programImages = PlaceHolderImages.filter((img) => programs.some((p) => p.id === img.id));

export function ProgramShowcase() {
  return (
    <section id="programs" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Explore Our Programs</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Find the perfect plan to match your fitness goals. Each program is crafted by experts to deliver results.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program) => {
            const image = programImages.find((img) => img.id === program.id);
            return (
              <Card key={program.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                {image && (
                  <div className="relative h-56 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                <CardHeader className="flex-row items-center gap-4">
                  {program.icon}
                  <CardTitle className="font-bold">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{program.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
                <Link href="/services">View All Services</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
