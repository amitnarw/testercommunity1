'use client';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserPlus, Send, ListPlus, CheckCircle } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    gsap.from('.step-card', {
      scrollTrigger: {
        trigger: '.steps-grid',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8
    });
  }, []);

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            A Simple Path to Production
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Follow these four simple steps to get your app tested and ready for Google Play.
          </p>
        </div>

        <div className="steps-grid grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.title} className="step-card text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 inline-block">
                  <step.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle>{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
