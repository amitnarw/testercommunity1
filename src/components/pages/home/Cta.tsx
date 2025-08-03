'use client';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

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
    <section id="cta" className="cta-section py-24 sm:py-40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-primary text-primary-foreground p-12 md:p-24 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display">
              Ready to Launch Your App?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80">
              Join our community and get your app production-ready in just 14 days. Stop worrying about policies and start focusing on your product.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-7 group">
                <Link href="#">
                  Get Started for Free
                  <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
