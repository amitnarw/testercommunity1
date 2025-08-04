import { Hero } from '@/components/pages/home/Hero';
import { TrustedBy } from '@/components/pages/home/TrustedBy';
import { HowItWorks } from '@/components/pages/home/HowItWorks';
import { Features } from '@/components/pages/home/Features';
import { Stats } from '@/components/pages/home/Stats';
import { Pricing } from '@/components/pages/home/Pricing';
import { Testimonials } from '@/components/pages/home/Testimonials';
import { Cta } from '@/components/pages/home/Cta';
import { AndroidApp } from '@/components/pages/home/AndroidApp';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <HowItWorks />
      <Features />
      <AndroidApp />
      <Stats />
      <Pricing />
      <Testimonials />
      <Cta />
    </>
  );
}
