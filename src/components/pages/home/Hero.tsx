'use client';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function Hero() {
    
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

    tl.fromTo('.hero-anim', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2 }
    );
    
    tl.fromTo('.hero-image', 
      { scale: 0.9, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 1.2 },
      "-=0.8"
    );

  }, []);

  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="hero-anim text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Get Your Android App Tested By <span className="text-primary">Real People</span>
            </h1>
            <p className="hero-anim text-lg text-muted-foreground">
              Effortlessly meet Google's 14-day closed testing requirement with our community of verified testers. Go from testing to production faster.
            </p>
            <div className="hero-anim flex gap-4">
              <Button asChild size="lg">
                <Link href="#">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/how-it-works">
                  How It Works
                </Link>
              </Button>
            </div>
          </div>
          <div>
            <Image 
              src="https://placehold.co/800x600.png"
              alt="App Testers Collaboration"
              data-ai-hint="app testing collaboration"
              width={800}
              height={600}
              className="hero-image rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
