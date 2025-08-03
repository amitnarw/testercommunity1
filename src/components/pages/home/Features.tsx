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
    description: 'Access a community of real, verified Android users from diverse backgrounds to ensure quality feedback.',
  },
  {
    icon: Globe,
    title: 'Global Access',
    description: 'Get testers from different regions and device types to ensure broad app compatibility and performance.',
  },
  {
    icon: ShieldCheck,
    title: 'Production-Ready',
    description: 'Meet Google\'s 14-day, 20-tester requirement with confidence and get to production faster.',
  },
  {
    icon: Check,
    title: 'Simple Process',
    description: 'Our streamlined platform makes it dead simple to submit your app and track testing progress.',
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
      stagger: 0.15,
      duration: 0.8
    });

    gsap.from('.features-image-container', {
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
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">Everything You Need to Launch</h2>
                <p className="text-lg text-muted-foreground">Our platform provides all the tools and testers to meet Google's latest requirements without the headache.</p>
            </div>
            {features.map((feature) => (
              <div key={feature.title} className="feature-item flex gap-6 items-start">
                <div className="p-3 bg-primary/10 flex-shrink-0">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display">{feature.title}</h3>
                  <p className="text-base text-muted-foreground mt-2">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="features-image-container">
            <Image
              src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800&h=1000&auto=format&fit=crop"
              alt="Feature illustration showing a dashboard with analytics and user data."
              width={800}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
