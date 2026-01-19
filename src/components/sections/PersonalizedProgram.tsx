"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generatePersonalizedProgram } from "@/ai/flows/generate-personalized-program";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"], {
    required_error: "Please select your fitness level.",
  }),
  preferences: z.string().min(3, "Please list at least one preference."),
  goal: z.string().min(3, "Please describe your fitness goal."),
});

type FormValues = z.infer<typeof formSchema>;

export function PersonalizedProgram() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedProgram, setGeneratedProgram] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessLevel: "beginner",
      preferences: "",
      goal: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneratedProgram(null);
    try {
      const result = await generatePersonalizedProgram(values);
      setGeneratedProgram(result.programSchedule);
    } catch (error: any) {
      console.error("Failed to generate program:", error);
      let description = "Failed to generate your personalized program. Please try again.";
      if (error?.message?.includes('503') || error?.message?.includes('overloaded')) {
        description = "The AI model is currently busy. Please try again in a moment.";
      }
      toast({
        title: "Error",
        description: description,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-trainer" className="py-16 md:py-24">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Your Personal AI Trainer</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Answer a few questions and our AI will generate a custom workout plan tailored just for you. Get started on the right track, right now.
            </p>
            <Card className="mt-8 shadow-lg">
              <CardHeader>
                <CardTitle>Create Your Plan</CardTitle>
                <CardDescription>Tell us about yourself and your goals.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fitnessLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fitness Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your experience" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner</SelectItem>
                              <SelectItem value="intermediate">Intermediate</SelectItem>
                              <SelectItem value="advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="preferences"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Workout Preferences</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., running, yoga, weightlifting" {...field} />
                          </FormControl>
                          <FormDescription>Separate different activities with a comma.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary Goal</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., lose 10 pounds, run a 5k, build muscle" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading} className="w-full font-bold" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        "Generate My Program"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="sticky top-24">
            <Card className={`transition-opacity duration-500 ${generatedProgram || isLoading ? 'opacity-100' : 'opacity-60'}`}>
              <CardHeader>
                <CardTitle>Your Personalized Program</CardTitle>
                <CardDescription>
                  {isLoading ? "Our AI is crafting your schedule..." : (generatedProgram ? "Here is your weekly plan:" : "Your custom plan will appear here.")}
                </CardDescription>
              </CardHeader>
              <CardContent className="min-h-[400px]">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  </div>
                ) : generatedProgram ? (
                  <div className="text-sm whitespace-pre-wrap leading-relaxed text-foreground">
                    {generatedProgram}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <p>Fill out the form to get started!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
