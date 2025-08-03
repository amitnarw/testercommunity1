'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MoveRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const Shape = ({ className, delay }: { className?: string; delay: string }) => (
  <div 
    className={cn('absolute rounded-full bg-primary/10', className)}
    style={{ animation: `float 6s ease-in-out infinite`, animationDelay: delay }}
  />
);

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0 z-0 opacity-50">
        <Shape className="w-64 h-64 top-1/4 left-1/4" delay="0s" />
        <Shape className="w-48 h-48 top-1/2 right-1/4" delay="2s" />
        <Shape className="w-32 h-32 bottom-1/4 left-1/3" delay="4s" />
        <Shape className="hidden md:block w-24 h-24 top-20 right-1/2" delay="1s" />
        <Shape className="hidden lg:block w-56 h-56 bottom-10 right-1/3" delay="3s" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div 
          className="animate-in fade-in slide-in-from-bottom-12 duration-1000"
        >
          <h1 className="font-headline text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 sm:text-7xl lg:text-8xl">
            Animate Your Web
          </h1>
        </div>
        <div 
          className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300"
        >
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Create stunning, high-performance websites with elegant animations that captivate your audience.
          </p>
        </div>
        <div 
          className="mt-10 animate-in fade-in zoom-in-95 duration-1000 delay-500"
        >
          <Button asChild size="lg" className="group">
            <Link href="#features">
              Get Started
              <MoveRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
