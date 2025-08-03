'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle, ListPlus, Send, UserPlus } from 'lucide-react';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: UserPlus,
    title: 'Sign Up',
    description: 'Create your account in minutes and set up your developer profile. It’s free to get started.',
  },
  {
    icon: Send,
    title: 'Submit Your App',
    description: "Provide the link to your app's closed test. We will guide you through the process step-by-step.",
  },
  {
    icon: ListPlus,
    title: 'Invite Testers',
    description: 'Invite our community of verified testers to your app. You need at least 20 testers for 14 days.',
  },
  {
    icon: CheckCircle,
    title: 'Get Production Ready',
    description: "After 14 days of continuous testing, you will meet Google's requirement and can apply for production access.",
  },
];

export default function HowItWorksPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const stepsElements = gsap.utils.toArray<HTMLDivElement>('.step-item');
    const line = timelineRef.current;

    gsap.set(line, { scaleY: 0, transformOrigin: 'top center' });
    gsap.to(line, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 20%',
        end: 'bottom 80%',
        scrub: true,
      },
    });

    stepsElements.forEach((step, i) => {
      gsap.from(step.querySelector('.step-content'), {
        opacity: 0,
        y: 50,
        scale: 0.95,
        scrollTrigger: {
          trigger: step,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      });
       gsap.from(step.querySelector('.step-icon'), {
        scale: 0,
        scrollTrigger: {
          trigger: step,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      });
    });
  }, { scope: containerRef });


  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">How It Works</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            A simple, straightforward process to get your app ready for Google Play.
          </p>
        </div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          <div
            ref={timelineRef}
            className="absolute left-8 md:left-1/2 top-0 h-full w-1 bg-border -translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-32">
            {steps.map((step, index) => (
              <div key={index} className="step-item flex items-start md:gap-12">
                
                <div className={`step-content w-full md:w-1/2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left md:order-3'}`}>
                  <h3 className="text-2xl font-bold font-display">{step.title}</h3>
                  <p className="mt-4 text-base text-muted-foreground">{step.description}</p>
                </div>

                <div className="step-icon flex-shrink-0 z-10 mx-auto absolute left-8 -translate-x-1/2 md:relative md:left-auto md:translate-x-0">
                  <div className="w-16 h-16 border-2 border-primary bg-background text-primary flex items-center justify-center">
                    <step.icon className="w-8 h-8" />
                  </div>
                </div>

                <div className="w-1/2 hidden md:block"></div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
