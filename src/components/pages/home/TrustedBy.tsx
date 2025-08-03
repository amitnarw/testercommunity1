'use client';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Note: Using real-looking but ultimately placeholder logos. 
// In a real project, these would be actual client logos.
const logos = [
  { name: 'Apex Innovations', src: '/logos/apex.svg' },
  { name: 'QuantumLeap', src: '/logos/quantum.svg' },
  { name: 'Stellar Solutions', src: '/logos/stellar.svg' },
  { name: 'Momentum Apps', src: '/logos/momentum.svg' },
  { name: 'Catalyst Co', src: '/logos/catalyst.svg' },
  { name: 'Vertex Labs', src: '/logos/vertex.svg' },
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
                className="h-8 object-contain opacity-50 hover:opacity-100 transition-opacity duration-300 dark:invert"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
