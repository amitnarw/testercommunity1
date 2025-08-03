'use client';
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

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

  const proPrice = isYearly ? 290 : 29;

  return (
    <section id="pricing" className="pricing-section py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">
            Choose Your Plan
          </h2>
          <p className="text-lg text-muted-foreground">
            Simple, transparent pricing. Get started for free. Upgrade when you're ready.
          </p>
          <div className="flex items-center justify-center space-x-4 pt-4">
            <Label htmlFor="billing-cycle" className="text-base">Monthly</Label>
            <Switch id="billing-cycle" checked={isYearly} onCheckedChange={setIsYearly} />
            <Label htmlFor="billing-cycle" className="text-base">Yearly (Save 15%)</Label>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          <Card className="pricing-card flex flex-col">
            <CardHeader className="p-8">
              <CardTitle className="text-2xl font-display">Free</CardTitle>
              <CardDescription className="text-base mt-2">For developers getting started</CardDescription>
              <div className="text-5xl font-bold mt-6">$0<span className="text-xl font-normal text-muted-foreground">/forever</span></div>
            </CardHeader>
            <CardContent className="space-y-4 p-8 flex-1">
              <ul className="space-y-4 text-base">
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Access to tester community</li>
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Invite up to 20 testers</li>
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Manual tester management</li>
              </ul>
            </CardContent>
            <CardFooter className="p-8 mt-auto">
              <Button className="w-full text-base" size="lg" variant="outline">Get Started</Button>
            </CardFooter>
          </Card>

          <Card className="pricing-card flex flex-col border-2 border-primary">
            <CardHeader className="p-8">
              <div className="flex justify-between items-center">
                <CardTitle className="text-2xl font-display">Professional</CardTitle>
                <div className="px-4 py-1 text-sm bg-primary text-primary-foreground">Recommended</div>
              </div>
              <CardDescription className="text-base mt-2">For serious developers and businesses</CardDescription>
              <div className="text-5xl font-bold mt-6">${proPrice}<span className="text-xl font-normal text-muted-foreground">/{isYearly ? 'year' : 'app'}</span></div>
            </CardHeader>
            <CardContent className="space-y-4 p-8 flex-1">
              <ul className="space-y-4 text-base">
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Everything in Free, plus:</li>
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Automated tester invitations</li>
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Tester activity tracking</li>
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Progress dashboard</li>
                <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" />Priority support</li>
              </ul>
            </CardContent>
            <CardFooter className="p-8 mt-auto">
              <Button className="w-full text-base" size="lg">Choose Professional</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
