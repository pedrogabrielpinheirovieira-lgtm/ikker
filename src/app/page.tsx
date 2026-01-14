import Image from 'next/image';
import {
  Baby,
  BarChart3,
  CheckCircle2,
  HeartHandshake,
  Moon,
  Sparkles,
  Users2,
} from 'lucide-react';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { AiPlayground } from '@/components/landing/ai-playground';
import { Testimonials } from '@/components/landing/testimonials';
import { ProgressTrackerDemo } from '@/components/landing/progress-tracker-demo';

const empathyPoints = [
  {
    title: 'Solidão',
    description: 'Sentindo que só você passa por isso?',
    icon: <Users2 className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Cansaço Mental',
    description: 'A exaustão que vai além do físico.',
    icon: <Moon className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Culpa',
    description: 'Questionando se você é uma boa mãe?',
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Insegurança',
    description: 'Com medo de estar fazendo tudo errado?',
    icon: <Baby className="h-8 w-8 text-primary" />,
  },
];

const features = [
  {
    title: 'Construtor de Rotinas',
    description: 'Crie uma rotina 3-3-3 personalizada para a idade e necessidades do seu bebê em segundos.',
    icon: <Baby className="h-6 w-6" />,
  },
  {
    title: 'Previsão com IA',
    description: 'Nossa IA analisa a rotina e prevê possíveis despertares antes que aconteçam.',
    icon: <Sparkles className="h-6 w-6" />,
  },
  {
    title: 'Acompanhe o Progresso',
    description: 'Registre o sono e veja a evolução do seu bebê em gráficos simples e motivadores.',
    icon: <BarChart3 className="h-6 w-6" />,
  },
  {
    title: 'Comunidade',
    description: 'Conecte-se com outras mães, troque experiências e encontre apoio.',
    icon: <Users2 className="h-6 w-6" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-calm');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover z-0 opacity-20"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
                Transforme noites de caos em momentos de paz.
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
                O guia da Rotina 3-3-3 para mães exaustas que buscam alívio e
                previsibilidade. Chega de noites em claro.
              </p>
              <div className="mt-8">
                <Button size="lg" className="font-headline tracking-wide">
                  Criar Minha Rotina de Alívio
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="empathy" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl text-foreground">
                Se você se sente assim, você não está sozinha.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Você não é uma mãe ruim. Você só não recebeu a orientação
                certa. Nós entendemos a sua dor.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {empathyPoints.map((point) => (
                <Card key={point.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto bg-secondary p-4 rounded-full w-fit">
                      {point.icon}
                    </div>
                    <CardTitle className="font-headline mt-4">
                      {point.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {point.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="solution" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-headline text-3xl md:text-4xl text-foreground">
                  A solução simples que vai te trazer alívio.
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Esqueça a complexidade. A Rotina 3-3-3 é uma sequência
                  simples que organiza o dia do seu bebê, trazendo a
                  previsibilidade que vocês tanto precisam para reduzir os
                  despertares noturnos.
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="text-foreground">
                      Mais previsibilidade no dia a dia.
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="text-foreground">
                      Redução significativa dos despertares noturnos.
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="text-foreground">
                      Mais tempo e paz para você, mãe.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-secondary rounded-lg p-8">
                 <ProgressTrackerDemo />
              </div>
            </div>
          </div>
        </section>

        <section id="ai-features" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl text-foreground">
                Sua assistente de sono particular com Inteligência Artificial
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Experimente o poder da nossa IA. Gere otimizações para sua
                rotina e preveja possíveis interrupções do sono do seu bebê.
              </p>
            </div>
            <div className="mt-12 max-w-4xl mx-auto">
              <AiPlayground />
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl text-foreground">
                Mães que encontraram a paz
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                A pessoa confia em quem fala, sente e vive como ela. Veja
                relatos reais.
              </p>
            </div>
            <Testimonials />
          </div>
        </section>

        <section id="cta" className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="font-headline text-3xl md:text-4xl">
              Chega de noites em claro. Comece a mudança hoje.
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-primary-foreground/80">
              Você não está comprando um curso, está comprando alívio. Recupere
              suas noites de sono e a sua tranquilidade.
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                variant="secondary"
                className="font-headline tracking-wide bg-white text-primary hover:bg-white/90"
              >
                Eu Quero Minhas Noites de Paz
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
