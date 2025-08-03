'use client';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserPlus, Send, ListPlus, CheckCircle } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: UserPlus,
    title: '1. Sign Up Free',
    description: 'Create an account and set up your developer profile in minutes.',
  },
  {
    icon: Send,
    title: '2. Submit Your App',
    description: 'Provide the link to your closed test. We will guide you through the process.',
  },
  {
    icon: ListPlus,
    title: '3. Get 20 Testers',
    description: 'Our system automatically invites our verified testers to join your app.',
  },
  {
    icon: CheckCircle,
    title: '4. Go to Production',
    description: 'After 14 days of testing, you can apply for production access.',
  },
];

export function HowItWorks() {
  useGSAP(() => {
    gsap.from(".step-card", {
      scrollTrigger: {
        trigger: ".steps-grid",
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 60,
      duration: 0.8,
      stagger: 0.2, // The stagger property should be directly in the animation vars
    });
  }, []);

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">
            A Simple Path to Production
          </h2>
          <p className="text-lg text-muted-foreground">
            Follow these four simple steps to get your app tested and ready for Google Play, hassle-free.
          </p>
        </div>

        <div className="steps-grid grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.title} className="step-card text-center bg-background border-2 border-transparent hover:border-primary transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="p-8">
                <div className="mx-auto mb-6 p-4 bg-primary/10 inline-block">
                  <step.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-display">{step.title}</CardTitle>
                <CardDescription className="text-base mt-2">{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="text-center mt-16">
            <Button asChild size="lg" variant="outline">
                <Link href="/how-it-works">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
