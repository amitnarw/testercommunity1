'use client';

import { useState, useEffect } from 'react';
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
  { href: '/how-it-works', label: 'How It Works', priority: true },
  { href: '/plans', label: 'Plans', priority: true },
  { href: '/testers', label: 'Testers', priority: false },
  { href: '/resources', label: 'Resources', priority: false },
  { href: '/faq', label: 'FAQ', priority: true },
  { href: '/blog', label: 'Blog', priority: false },
  { href: '/support', label: 'Support', priority: true },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useGSAP(() => {
    gsap.fromTo('.header-anim', 
      { y: -120, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.5 }
    );
  }, []);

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
        <nav className="hidden items-center gap-1 xl:gap-4 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'header-anim text-base font-medium transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-muted-foreground',
                !link.priority && 'hidden lg:block'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
            <ThemeSwitcher className="header-anim"/>
            <Button variant="ghost" asChild className="header-anim text-lg">
                <Link href="#">Log in</Link>
            </Button>
            <Button asChild className="header-anim text-lg" size="lg">
                <Link href="#">Sign Up</Link>
            </Button>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </Button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <nav className="flex flex-col items-center gap-8 py-8 bg-background border-t">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-xl font-medium transition-colors hover:text-primary',
                   pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-6 w-full px-8 mt-4">
                 <Button variant="ghost" asChild size="lg" className="text-xl">
                    <Link href="#" onClick={() => setIsMenuOpen(false)}>Log in</Link>
                </Button>
                <Button asChild size="lg" className="text-xl">
                    <Link href="#" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                </Button>
                <ThemeSwitcher className="mx-auto"/>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
