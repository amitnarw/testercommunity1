'use client';
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Jane Doe',
    app: 'PhotoEditor Pro',
    quote: 'This service was a lifesaver! We met the 14-day requirement in no time. Highly recommended for any developer.',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'woman portrait'
  },
  {
    name: 'John Smith',
    app: 'TaskMaster',
    quote: 'The process was incredibly simple and the testers were genuinely helpful. We got great feedback and got approved quickly.',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'man portrait'
  },
  {
    name: 'Alex Johnson',
    app: 'FitTrack',
    quote: 'I was stuck for weeks trying to find enough testers. This platform solved my problem in a day. Amazing!',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'person portrait'
  },
];

export function Testimonials() {
  useGSAP(() => {
    gsap.from('.testimonial-card', {
      scrollTrigger: {
        trigger: '.testimonials-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8
    });
  }, []);

  return (
    <section id="testimonials" className="testimonials-section py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Developers
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            See what our users are saying about their experience.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="testimonial-card">
              <CardContent className="pt-6">
                <blockquote className="text-foreground">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-6 flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                    data-ai-hint={testimonial.aiHint}
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.app}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
