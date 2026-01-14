import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
           <Image 
            src="https://i.imgur.com/qBrtDDH.png"
            alt="Night Guardian Logo"
            width={150}
            height={33}
            className="object-contain mix-blend-multiply dark:mix-blend-normal"
          />
        </div>
        <p className="text-sm text-muted-foreground text-center">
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
