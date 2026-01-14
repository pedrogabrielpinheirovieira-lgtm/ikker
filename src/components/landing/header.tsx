import { MoonStar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <MoonStar className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-semibold text-foreground">
            Night Guardian
          </span>
        </div>
        <Button variant="ghost" className="font-headline tracking-wide">
          Começar Agora
        </Button>
      </div>
    </header>
  );
}
