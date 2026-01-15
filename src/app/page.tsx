import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <section className="w-full">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl tracking-tight">
                A rotina que pode ajudar seu bebê a{' '}
                <span className="text-destructive">
                  "Dormir Até 12 HORAS"
                </span>{' '}
                POR NOITE
              </h1>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
