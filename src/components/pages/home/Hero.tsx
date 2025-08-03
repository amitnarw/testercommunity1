'use client';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function Hero() {
    
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, delay: 0.5 });

    tl.fromTo('.hero-anim', 
        { y: 80, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 }
    );
    
    tl.fromTo('.hero-image', 
      { scale: 0.95, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 1.5 },
      "-=1"
    );

  }, []);

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="hero-anim text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl font-display">
              Get Your Android App Tested By <span className="text-primary">Real People</span>
            </h1>
            <p className="hero-anim text-xl text-muted-foreground max-w-xl">
              Effortlessly meet Google's 14-day closed testing requirement with our global community of verified testers. Go from testing to production faster.
            </p>
            <div className="hero-anim flex gap-4">
              <Button asChild size="lg" className="text-lg px-8 py-7 group">
                <Link href="#">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-7">
                <Link href="/how-it-works">
                  How It Works
                </Link>
              </Button>
            </div>
          </div>
          <div className="hero-image">
            <Image 
              src="https://placehold.co/800x800.png"
              alt="App Testers Collaboration"
              data-ai-hint="app testing mobile"
              width={800}
              height={800}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
