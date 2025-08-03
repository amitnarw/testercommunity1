'use client';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check, Globe, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Users,
    title: 'Verified Testers',
    description: 'Access a community of real, verified Android users.',
  },
  {
    icon: Globe,
    title: 'Global Access',
    description: 'Get testers from different regions to ensure compatibility.',
  },
  {
    icon: ShieldCheck,
    title: 'Production-Ready',
    description: 'Meet Google\'s 14-day testing requirement with confidence.',
  },
  {
    icon: Check,
    title: 'Simple Process',
    description: 'Our streamlined platform makes it easy to get started.',
  },
];

export function Features() {
  useGSAP(() => {
    gsap.from('.feature-item', {
      scrollTrigger: {
        trigger: '.features-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 0.8
    });

    gsap.from('.features-image', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top 70%',
            toggleActions: 'play none none none',
        },
        opacity: 0,
        scale: 0.9,
        duration: 1.2
    });
  }, []);

  return (
    <section id="features" className="features-section py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything You Need to Launch</h2>
                <p className="text-muted-foreground">Our platform provides all the tools to meet Google's requirements.</p>
            </div>
            {features.map((feature) => (
              <div key={feature.title} className="feature-item flex gap-4 items-start">
                <div className="p-3 rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <Image
              src="https://placehold.co/800x800.png"
              alt="Feature illustration"
              data-ai-hint="dashboard analytics"
              width={800}
              height={800}
              className="features-image rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
