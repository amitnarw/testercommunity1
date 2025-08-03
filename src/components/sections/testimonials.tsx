import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatedView } from '@/components/ui/animated-view';

const testimonials = [
  {
    name: 'Sarah Dole',
    title: 'Frontend Developer',
    quote: 'AnimateScroll has completely changed how I approach landing pages. The animations are so smooth and easy to implement!',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'woman portrait'
  },
  {
    name: 'John Brix',
    title: 'UI/UX Designer',
    quote: 'The design is clean, modern, and just beautiful. It’s the perfect starting point for any high-quality project.',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'man portrait'
  },
  {
    name: 'Alex G.',
    title: 'Full-Stack Engineer',
    quote: 'Finally, a template that understands performance. The code is clean, and the focus on transform and opacity is a game-changer.',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'person portrait'
  }
];

export function TestimonialsSection() {
  return (
     <section id="testimonials" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
         <AnimatedView className="max-w-3xl mx-auto text-center space-y-4 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 duration-500">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Testimonials
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Loved by Developers Worldwide
            </h2>
          </AnimatedView>
          
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <AnimatedView key={testimonial.name} className="data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-bottom-16 duration-500" style={{'--animate-delay': `${i * 150}ms`}}>
                <Card className="h-full bg-secondary shadow-lg">
                  <CardContent className="pt-6">
                    <blockquote className="text-lg text-foreground">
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
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedView>
            ))}
          </div>
      </div>
    </section>
  );
}
