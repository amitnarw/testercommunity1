'use client';
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '10K+', label: 'Tests Completed' },
  { value: '98%', label: 'Success Rate' },
  { value: '48 Hours', label: 'Average Start Time' },
  { value: '50+', label: 'Countries Represented' },
];

export function Stats() {
  useGSAP(() => {
    gsap.from('.stat-item', {
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8,
    });
  }, []);

  return (
    <section className="stats-section py-24 sm:py-32 bg-secondary relative grainy overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <div key={index} className="stat-item text-center">
                <p className="text-5xl font-bold text-primary font-display">{stat.value}</p>
                <p className="mt-2 text-base text-muted-foreground font-medium">{stat.label}</p>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
}
