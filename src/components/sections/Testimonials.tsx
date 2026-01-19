"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Autoplay from "embla-carousel-autoplay";
import * as React from "react";

const testimonials = [
  {
    id: "testimonial-1",
    name: "Jessica M.",
    quote: "FitStart completely transformed my fitness journey. The personalized plan was a game-changer! I've never felt stronger or more motivated.",
  },
  {
    id: "testimonial-2",
    name: "David L.",
    quote: "I was stuck in a rut before I found FitStart. The variety in the workouts kept me engaged, and I'm seeing results I never thought possible.",
  },
  {
    id: "testimonial-3",
    name: "Sarah K.",
    quote: "The community and support here are incredible. It's more than just a fitness app; it's a family. Highly recommend to anyone at any fitness level.",
  },
];

const testimonialImages = PlaceHolderImages.filter((img) => testimonials.some((t) => t.id === img.id));

export function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Success Stories</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from our members who have transformed their lives with FitStart.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = testimonialImages.find((img) => img.id === testimonial.id);
              return (
                <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col items-center text-center p-6 shadow-sm">
                      <CardContent className="flex flex-col items-center flex-grow p-0">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={testimonial.name}
                            width={80}
                            height={80}
                            className="rounded-full mb-4 ring-2 ring-primary/50"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <blockquote className="text-muted-foreground flex-grow italic">
                          "{testimonial.quote}"
                        </blockquote>
                        <p className="mt-4 font-bold font-headline text-primary">{testimonial.name}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
