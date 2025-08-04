'use client';
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const appFeatures = [
    "Track your testing progress on the go.",
    "Get real-time notifications from testers.",
    "Manage multiple app tests from one account.",
    "Communicate directly with your testers."
]

export function AndroidApp() {

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.android-app-section',
                start: 'top 60%',
                toggleActions: 'play none none none'
            }
        });

        tl.from('.android-app-image', {
            opacity: 0,
            scale: 0.8,
            duration: 1.2,
            ease: 'power3.out'
        }).from('.android-app-content > *', {
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.8');

    }, []);

    return (
        <section className="android-app-section py-24 sm:py-32 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="android-app-image">
                        <Image 
                            src="https://images.unsplash.com/photo-1601999132473-50169745919c?q=80&w=1000&h=1000&auto=format&fit=crop&crop=faces" 
                            alt="Android App Screenshot"
                            width={1000}
                            height={1000}
                            className="mx-auto"
                            data-ai-hint="app screenshot"
                        />
                    </div>
                    <div className="android-app-content">
                        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">Manage Your Tests Anywhere</h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                            Our official Android app makes it easier than ever to manage your closed tests. Get everything you need, right in your pocket.
                        </p>
                        <ul className="mt-8 space-y-4">
                            {appFeatures.map((feature, index) => (
                                <li key={index} className="flex items-center gap-3 text-base">
                                    <Check className="h-6 w-6 text-primary flex-shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                         <div className="mt-10">
                            <Button asChild size="lg" variant="outline">
                                <Link href="#">
                                    Get it on Google Play
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
