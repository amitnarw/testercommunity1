'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const GsapProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    // Setting default animation properties
    gsap.defaults({
      ease: 'power3.out',
      duration: 1,
    });

    // Setting matchMedia for responsive animations
    ScrollTrigger.matchMedia({
      '(prefers-reduced-motion: no-preference)': () => {
        // Your GSAP animations for users who prefer motion
      },
    });

    return () => {
      // Cleanup GSAP instances on unmount
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return <>{children}</>;
};
