import Image from 'next/image';
import { AnimatedView } from '@/components/ui/animated-view';

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedView className="space-y-6 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-left-24 duration-700">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              About Us
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Crafting Digital Experiences
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              We are a community of creators, designers, and developers passionate about building beautiful and performant web experiences. Our mission is to push the boundaries of web design and create digital products that are not only functional but also delightful to use.
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Inspired by the best, we focus on clean code, modern aesthetics, and seamless animations to bring ideas to life.
            </p>
          </AnimatedView>
          <AnimatedView className="data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-right-24 duration-700">
            <Image
              src="https://placehold.co/800x600.png"
              alt="Team working on a project"
              data-ai-hint="collaboration team"
              width={800}
              height={600}
              className="rounded-xl shadow-2xl shadow-primary/10"
            />
          </AnimatedView>
        </div>
      </div>
    </section>
  );
}
