'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { cn } from '@/lib/utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ThemeSwitcher } from './ThemeSwitcher';

const navLinks = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/testers', label: 'Testers' },
  { href: '/blog', label: 'Blog' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.header-anim', 
      { y: -120, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.5 }
    );
  }, []);
  
  useGSAP(() => {
    if (isMenuOpen) {
      gsap.fromTo(mobileMenuRef.current, 
        { y: -30, opacity: 0, display: 'none' },
        { y: 0, opacity: 1, display: 'block', duration: 0.3, ease: 'power2.out' }
      );
    } else {
      gsap.to(mobileMenuRef.current, 
        { y: -30, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => {
          gsap.set(mobileMenuRef.current, { display: 'none' });
        }}
      );
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-300',
        isScrolled || isMenuOpen ? 'bg-background/80 backdrop-blur-sm border-b' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-6">
        <Logo className="header-anim" />
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'header-anim text-base font-medium transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
            <ThemeSwitcher className="header-anim"/>
            <Button variant="ghost" asChild className="header-anim">
                <Link href="/login">Log in</Link>
            </Button>
            <Button asChild className="header-anim" size="default">
                <Link href="/signup">Sign Up</Link>
            </Button>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </Button>
      </div>
      <div ref={mobileMenuRef} className="hidden md:hidden">
        <nav className="flex flex-col items-center gap-8 py-8 bg-background border-t">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-lg font-medium transition-colors hover:text-primary',
                 pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              )}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-6 w-full px-8 mt-4">
               <Button variant="ghost" asChild size="lg" className="text-lg">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>Log in</Link>
              </Button>
              <Button asChild size="lg" className="text-lg">
                  <Link href="/signup" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
              </Button>
              <ThemeSwitcher className="mx-auto"/>
          </div>
        </nav>
      </div>
    </header>
  );
}
