import Link from "next/link";
import { Logo } from "./Logo";
import { Github, Twitter, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <Logo />
            <p className="text-base text-muted-foreground max-w-xs">
              Helping Android developers meet Google's testing requirements with a community of real, verified testers.
            </p>
            <div className="flex gap-2">
              <Button asChild variant="ghost" size="icon" aria-label="Github">
                  <Link href="#"><Github className="h-5 w-5" /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" aria-label="Twitter">
                  <Link href="#"><Twitter className="h-5 w-5" /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
                  <Link href="#"><Linkedin className="h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Product</h4>
              <ul className="space-y-3">
                <li><Link href="/how-it-works" className="text-base text-muted-foreground hover:text-foreground">How It Works</Link></li>
                <li><Link href="/plans" className="text-base text-muted-foreground hover:text-foreground">Pricing</Link></li>
                <li><Link href="/testers" className="text-base text-muted-foreground hover:text-foreground">Testers</Link></li>
                <li><Link href="/faq" className="text-base text-muted-foreground hover:text-foreground">FAQ</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Company</h4>
              <ul className="space-y-3">
                 <li><Link href="#" className="text-base text-muted-foreground hover:text-foreground">About Us</Link></li>
                 <li><Link href="/blog" className="text-base text-muted-foreground hover:text-foreground">Blog</Link></li>
                 <li><Link href="/support" className="text-base text-muted-foreground hover:text-foreground">Support</Link></li>
              </ul>
            </div>
             <div className="space-y-4">
              <h4 className="font-semibold text-lg">Resources</h4>
              <ul className="space-y-3">
                <li><Link href="/resources" className="text-base text-muted-foreground hover:text-foreground">Developer Resources</Link></li>
                <li><Link href="#" className="text-base text-muted-foreground hover:text-foreground">Documentation</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Legal</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-base text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
                <li><Link href="#" className="text-base text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 text-center text-base text-muted-foreground">
          © {new Date().getFullYear()} TestersCommunity. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
