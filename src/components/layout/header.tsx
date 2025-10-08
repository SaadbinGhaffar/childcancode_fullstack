import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Rocket className="h-6 w-6 text-accent" />
          <span className="font-bold sm:inline-block text-lg">Code Campus</span>
        </Link>
        <nav className="hidden flex-1 md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/#courses" className="text-foreground/60 transition-colors hover:text-foreground/80">Courses</Link>
          <Link href="/#testimonials" className="text-foreground/60 transition-colors hover:text-foreground/80">Testimonials</Link>
          <Link href="/#contact" className="text-foreground/60 transition-colors hover:text-foreground/80">Contact</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild variant="default">
            <Link href="/#courses">View Courses</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
