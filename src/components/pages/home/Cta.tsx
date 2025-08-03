'use client';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Cta() {
    useGSAP(() => {
    gsap.from('.cta-section > div', {
      scrollTrigger: {
        trigger: '.cta-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      scale: 0.9,
      duration: 1
    });
  }, []);

  return (
    <section id="cta" className="cta-section py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Launch Your App?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Join our community and get your app production-ready in just 14 days.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                <Link href="#">
                  Get Started for Free
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
