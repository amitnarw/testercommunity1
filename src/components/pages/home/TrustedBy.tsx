'use client';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const logos = [
  { name: 'Apex Innovations', src: 'https://placehold.co/150x50.png', hint: 'company logo' },
  { name: 'QuantumLeap', src: 'https://placehold.co/150x50.png', hint: 'tech logo' },
  { name: 'Stellar Solutions', src: 'https://placehold.co/150x50.png', hint: 'startup logo' },
  { name: 'Momentum Apps', src: 'https://placehold.co/150x50.png', hint: 'app logo' },
  { name: 'Catalyst Co', src: 'https://placehold.co/150x50.png', hint: 'minimalist logo' },
  { name: 'Vertex Labs', src: 'https://placehold.co/150x50.png', hint: 'creative logo' },
];

export function TrustedBy() {

  useGSAP(() => {
    gsap.from('.trusted-by-section', {
      scrollTrigger: {
        trigger: '.trusted-by-section',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      duration: 1.5,
      ease: 'power3.inOut'
    });
  }, [])

  return (
    <section className="trusted-by-section py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-center text-lg font-semibold text-muted-foreground tracking-wider mb-12">
          TRUSTED BY THOUSANDS OF DEVELOPERS WORLDWIDE
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-10 items-center">
          {logos.map((logo, index) => (
            <div key={index} className="flex justify-center">
              <img
                src={logo.src}
                alt={logo.name}
                data-ai-hint={logo.hint}
                className="h-8 object-contain opacity-50 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
