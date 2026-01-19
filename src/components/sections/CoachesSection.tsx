import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Mail, Linkedin } from "lucide-react";
import Link from "next/link";

const coaches = [
  {
    id: "coach-denzel-otunga",
    name: "Denzel Otunga",
    role: "Head Strength Coach",
    bio: "Denzel is a certified strength and conditioning specialist with a passion for helping clients achieve their peak performance.",
    email: "denzel@fitstart.com",
    linkedin: "#",
  },
  {
    id: "coach-jesse-obora",
    name: "Jesse Obora",
    role: "Yoga & Flexibility Guru",
    bio: "Jesse brings a calm and focused approach to fitness, specializing in yoga and mobility to improve your overall well-being.",
    email: "jesse@fitstart.com",
    linkedin: "#",
  },
];

const coachImages = PlaceHolderImages.filter(img => coaches.some(c => c.id === img.id));

export function CoachesSection() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Meet Your Coaches</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our world-class coaches are here to guide and support you on your fitness journey.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {coaches.map((coach) => {
            const image = coachImages.find(img => img.id === coach.id);
            return (
              <Card key={coach.id} className="flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                {image && (
                  <div className="relative h-80 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={`Portrait of ${coach.name}`}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{coach.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{coach.role}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{coach.bio}</p>
                </CardContent>
                <CardFooter className="flex-col items-start gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4"/>
                        <a href={`mailto:${coach.email}`} className="hover:text-primary transition-colors">
                            {coach.email}
                        </a>
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Linkedin className="h-4 w-4"/>
                         <Link href={coach.linkedin} className="hover:text-primary transition-colors">
                            LinkedIn Profile
                        </Link>
                    </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
