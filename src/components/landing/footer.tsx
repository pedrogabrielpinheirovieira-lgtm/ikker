import { MoonStar } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <MoonStar className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-semibold text-foreground">
            Night Guardian
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Night Guardian. Todos os direitos reservados.
        </p>
        <div className="flex gap-4">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Termos de Serviço
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
