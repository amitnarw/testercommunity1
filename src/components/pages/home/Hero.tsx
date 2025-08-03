'use client';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";

export function Hero() {
    
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, delay: 0.5 });

    tl.fromTo('.hero-anim', 
        { y: 80, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 }
    );
    
    gsap.fromTo('.hero-bg', 
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2, ease: 'power3.out' }
    )

  }, []);

  return (
    <section className="py-32 sm:py-40 relative overflow-hidden bg-secondary">
      <div className="hero-bg absolute inset-0 bg-[url('/bg-pattern.svg')] bg-center opacity-30 dark:opacity-10"></div>
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="hero-anim text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-display">
              Get Your Android App Tested By <span className="text-primary">Real People</span>
            </h1>
            <p className="hero-anim text-lg text-muted-foreground max-w-2xl mx-auto mt-8">
              Effortlessly meet Google's 14-day closed testing requirement with our global community of verified testers. Go from testing to production faster with our web platform or Android app.
            </p>
            <div className="hero-anim flex flex-col sm:flex-row gap-4 mt-10 justify-center items-center">
              <Button asChild size="lg">
                <Link href="/plans">
                  View Plans
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/how-it-works">
                  How It Works
                </Link>
              </Button>
            </div>
            <div className="hero-anim mt-8">
               <Link href="#" aria-label="Get it on Google Play">
                    <Image src="/google-play-badge.png" alt="Google Play Badge" width={180} height={54} className="mx-auto" />
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
}
