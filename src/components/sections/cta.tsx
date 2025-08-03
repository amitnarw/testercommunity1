import { Button } from '@/components/ui/button';
import { AnimatedView } from '@/components/ui/animated-view';
import Link from 'next/link';

export function CtaSection() {
  return (
    <section id="cta" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedView className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-16 text-center data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 duration-500">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to Build Something Amazing?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Join our community and start creating beautiful, animated websites today.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                <Link href="#">
                  Get Started for Free
                </Link>
              </Button>
            </div>
          </div>
        </AnimatedView>
      </div>
    </section>
  );
}
