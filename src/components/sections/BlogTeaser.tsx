import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

const posts = [
  {
    id: "blog-1",
    title: "The Ultimate Guide to Meal Prepping",
    excerpt: "Save time and eat healthier with our step-by-step guide to meal prepping for the week.",
    date: "May 20, 2024",
  },
  {
    id: "blog-2",
    title: "5 Morning Stretches to Boost Your Energy",
    excerpt: "Start your day right with these simple stretches that will wake up your body and mind.",
    date: "May 15, 2024",
  },
  {
    id: "blog-3",
    title: "Choosing the Right Running Shoes for You",
    excerpt: "Don't let foot pain slow you down. Find out how to select the perfect running shoes for your gait and goals.",
    date: "May 10, 2024",
  },
];

const postImages = PlaceHolderImages.filter((img) => posts.some((p) => p.id === img.id));

export function BlogTeaser() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">From Our Blog</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get the latest fitness tips, nutrition advice, and wellness strategies from our experts.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => {
            const image = postImages.find((img) => img.id === post.id);
            return (
              <Card key={post.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                {image && (
                  <Link href="#" className="block" aria-label={`Read more about ${post.title}`}>
                    <div className="relative h-56 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </Link>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl leading-snug">
                    <Link href="#" className="hover:text-primary transition-colors">{post.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </CardFooter>
              </Card>
            );
          })}
        </div>
        <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
                <Link href="#">Read More Articles</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
