import Link from 'next/link';
import { BookMarked } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <BookMarked className="h-6 w-6 text-primary" strokeWidth={1.5} />
          <span className="font-headline text-xl font-bold tracking-tight">
            Lucia's Lookbook
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/">Blog</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/generate-image">Create</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
