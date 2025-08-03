'use client';
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Jane Doe',
    app: 'PhotoEditor Pro',
    quote: 'This service was a lifesaver! We met the 14-day requirement in no time. Highly recommended for any developer looking to launch smoothly on Google Play.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&h=100&auto=format&fit=crop',
    aiHint: 'woman portrait'
  },
  {
    name: 'John Smith',
    app: 'TaskMaster',
    quote: 'The process was incredibly simple and the testers were genuinely helpful. We got great feedback, fixed crucial bugs, and got approved on our first attempt.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&h=100&auto=format&fit=crop',
    aiHint: 'man portrait'
  },
  {
    name: 'Alex Johnson',
    app: 'FitTrack',
    quote: 'I was stuck for weeks trying to find enough testers. This platform solved my problem in a day. The dashboard made it easy to track progress. Amazing!',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&h=100&auto=format&fit=crop',
    aiHint: 'person portrait'
  },
   {
    name: 'Emily White',
    app: 'RecipeFinder',
    quote: 'As a solo developer, finding 20 testers was my biggest hurdle. TestersCommunity made it effortless. The feedback was insightful and professional.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop',
    aiHint: 'woman developer'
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
    <section id="testimonials" className="testimonials-section py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">
            Trusted by Developers
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our users are saying about their experience getting their apps to production.
          </p>
        </div>

        <Carousel 
          opts={{ align: "start", loop: true }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <Card className="testimonial-card h-full bg-background flex flex-col">
                    <CardContent className="p-8 flex-1 flex flex-col">
                      <blockquote className="text-lg text-foreground flex-1">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="mt-8 flex items-center gap-4">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={56}
                          height={56}
                          className="w-14 h-14 object-cover"
                        />
                        <div>
                          <p className="font-semibold text-base">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.app}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2" />
          <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2" />
        </Carousel>
      </div>
    </section>
  );
}
