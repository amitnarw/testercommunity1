import { Layers, ShieldCheck, Zap, BarChart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnimatedView } from '@/components/ui/animated-view';

const features = [
  {
    icon: Layers,
    title: 'Modern Layouts',
    description: 'Built with responsive CSS Grid and Flexbox for perfect alignment on any device.',
  },
  {
    icon: Zap,
    title: 'Performant Animations',
    description: 'Leveraging hardware-accelerated transforms for silky smooth 60fps animations.',
  },
  {
    icon: ShieldCheck,
    title: 'Accessible Design',
    'description': 'Semantic HTML and ARIA attributes ensure your site is usable by everyone.',
  },
  {
    icon: BarChart,
    title: 'Scroll-Triggered',
    description: 'Engage users with elegant animations that trigger as they scroll through sections.',
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedView className="max-w-3xl mx-auto text-center space-y-4 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 duration-500">
           <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Core Features
            </div>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Why Choose AnimateScroll?
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            We provide a robust set of features to build modern, animated websites with ease.
          </p>
        </AnimatedView>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <AnimatedView key={feature.title} className="data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-bottom-16 duration-500" style={{'--animate-delay': `${i * 150}ms`}}>
              <Card className="h-full bg-background/50 hover:bg-background/80 transition-colors hover:-translate-y-2 duration-300 shadow-lg">
                <CardHeader>
                  <div className="p-3 rounded-md bg-primary/10 inline-block mb-4">
                     <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </AnimatedView>
          ))}
        </div>
      </div>
    </section>
  );
}
