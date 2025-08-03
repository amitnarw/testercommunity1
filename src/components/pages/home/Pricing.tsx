'use client';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  useGSAP(() => {
    gsap.from('.pricing-card', {
      scrollTrigger: {
        trigger: '.pricing-section',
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
    <section id="pricing" className="pricing-section py-24 sm:py-32 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Choose Your Plan
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Simple, transparent pricing. Get started for free.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <Card className="pricing-card">
            <CardHeader>
              <CardTitle>Free</CardTitle>
              <CardDescription>For developers getting started</CardDescription>
              <div className="text-4xl font-bold mt-4">$0<span className="text-lg font-normal text-muted-foreground">/forever</span></div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Access to tester community</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Invite up to 20 testers</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Manual tester management</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">Get Started</Button>
            </CardFooter>
          </Card>

          <Card className="pricing-card border-primary">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Professional</CardTitle>
                <div className="px-3 py-1 text-sm rounded-full bg-primary text-primary-foreground">Recommended</div>
              </div>
              <CardDescription>For serious developers and businesses</CardDescription>
              <div className="text-4xl font-bold mt-4">$29<span className="text-lg font-normal text-muted-foreground">/app</span></div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Everything in Free, plus:</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Automated tester invitations</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Tester activity tracking</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Progress dashboard</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />Priority support</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Choose Professional</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
