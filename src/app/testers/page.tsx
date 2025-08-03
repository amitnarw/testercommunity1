import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CheckCircle, Globe, Smartphone } from 'lucide-react';
import Link from 'next/link';

const testers = [
  { name: 'Anna, USA', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop', hint: 'woman portrait' },
  { name: 'Raj, India', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop', hint: 'man portrait' },
  { name: 'Maria, Brazil', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&h=150&auto=format&fit=crop', hint: 'woman smiling' },
  { name: 'Kenji, Japan', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&auto=format&fit=crop', hint: 'man profile' },
  { name: 'Fatima, Nigeria', avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=150&h=150&auto=format&fit=crop', hint: 'woman professional' },
  { name: 'Lars, Germany', avatar: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=150&h=150&auto=format&fit=crop', hint: 'man glasses' },
];

const benefits = [
    { icon: Globe, title: 'Global Reach', description: 'Our testers come from over 50 countries, ensuring your app is tested across different regions and cultures.' },
    { icon: CheckCircle, title: 'Verified & Real', description: 'Every tester is a real person with a verified Google account. We screen for quality and engagement.'},
    { icon: Smartphone, title: 'Diverse Devices', description: 'Get feedback from a wide range of Android devices, from budget phones to high-end flagships.'}
]

export default function TestersPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-secondary relative grainy overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl font-display">
              Our Global Community of Testers
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              We connect you with a diverse, verified, and engaged community of real Android users ready to help you build a better app.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
           <div className="grid md:grid-cols-3 gap-12">
               {benefits.map(benefit => (
                   <div key={benefit.title} className="text-center">
                       <div className="p-4 bg-primary/10 inline-block mb-6">
                            <benefit.icon className="h-10 w-10 text-primary" />
                       </div>
                       <h3 className="text-2xl font-bold font-display">{benefit.title}</h3>
                       <p className="mt-3 text-lg text-muted-foreground">{benefit.description}</p>
                   </div>
               ))}
           </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold tracking-tight sm:text-6xl font-display">Meet Some of Our Testers</h2>
            <p className="mt-6 text-xl text-muted-foreground">
              A snapshot of our diverse community members from around the world.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {testers.map((tester) => (
              <div key={tester.name} className="text-center">
                <Image
                  src={tester.avatar}
                  alt={tester.name}
                  width={150}
                  height={150}
                  className="mx-auto w-36 h-36 object-cover"
                />
                <h4 className="mt-4 text-xl font-semibold">{tester.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center bg-primary/10 p-12">
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">Ready to Connect with Testers?</h2>
                <p className="mt-6 text-xl text-muted-foreground">
                    Get started today and fulfill Google's testing requirements in just 14 days.
                </p>
                <div className="mt-10">
                    <Button asChild size="lg" className="text-lg">
                        <Link href="/plans">See Our Plans</Link>
                    </Button>
                </div>
            </div>
        </div>
      </section>
    </>
  );
}
