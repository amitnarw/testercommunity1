import { TestTube2 } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({className}: {className?: string}) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} aria-label="TestersCommunity homepage">
      <TestTube2 className="h-8 w-8 text-primary" />
      <span className="text-2xl font-bold text-foreground font-display">
        TestersCommunity
      </span>
    </Link>
  );
}
