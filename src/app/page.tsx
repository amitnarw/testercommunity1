import { Hero } from '@/components/pages/home/Hero';
import { HowItWorks } from '@/components/pages/home/HowItWorks';
import { Features } from '@/components/pages/home/Features';
import { Pricing } from '@/components/pages/home/Pricing';
import { Testimonials } from '@/components/pages/home/Testimonials';
import { Cta } from '@/components/pages/home/Cta';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <Testimonials />
      <Cta />
    </>
  );
}
