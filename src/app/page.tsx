import Image from 'next/image';
import {
  Baby,
  BarChart3,
  CheckCircle2,
  HeartHandshake,
  Lightbulb,
  Moon,
  Sparkles,
  Users2,
  Video,
  X,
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

const howItWorksSteps = [
    {
        title: "Preparação da Noite",
        description: "Aprenda a criar um ambiente calmo e previsível que sinaliza para o bebê a hora de descansar.",
    },
    {
        title: "Sequência Previsível",
        description: "Siga uma sequência simples de 3 passos que organiza a noite e reduz a confusão dos despertares.",
    },
    {
        title: "Ação na Madrugada",
        description: "Saiba exatamente o que fazer quando o bebê acordar, sem desespero e com confiança.",
    }
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'mother-baby-night');
  const authorImage = PlaceHolderImages.find((img) => img.id === 'author-photo');
  const vslImage = PlaceHolderImages.find((img) => img.id === 'vsl-placeholder');


  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* 1. PRIMEIRA DOBRA (IDENTIFICAÇÃO) */}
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
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl tracking-tight">
                Você não está falhando. Você só está exausta.
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
                Uma rotina noturna simples para te devolver a clareza e a previsibilidade, sem promessas milagrosas.
              </p>
              <div className="mt-8">
                <Button size="lg" className="font-headline tracking-wide">
                  Quero entender como
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BLOCO DE IDENTIFICAÇÃO PROFUNDA */}
        <section id="empathy" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Se você se sente assim, você não está sozinha.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Você não é uma mãe ruim. Você só não recebeu a orientação
                certa. Nós entendemos a sua dor.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {empathyPoints.map((point) => (
                <Card key={point.title} className="text-center border-2 border-transparent hover:border-primary transition-all hover:scale-105">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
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

        {/* 3. BLOCO DE QUEBRA DE CRENÇA */}
         <section id="belief-breaker" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
                <Lightbulb className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="font-headline text-3xl md:text-4xl">
                O problema não é você, nem o seu bebê.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Você já ouviu de tudo: “deixa chorar”, “é só uma fase”, “aproveita que passa rápido”. A verdade é que o caos noturno não é culpa sua. A falta de uma rotina clara e previsível é o que gera a exaustão e a insegurança. A boa notícia? Isso tem solução, e ela é mais simples do que você imagina.
              </p>
            </div>
          </div>
        </section>

        {/* 4. BLOCO DA VSL */}
        <section id="vsl" className="py-16 md:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="font-headline text-3xl md:text-4xl">Uma conversa de mãe para mãe</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">Aperte o play e deixe eu te mostrar como a previsibilidade pode transformar suas noites. Sem julgamentos, sem regras complexas. Apenas alívio.</p>
                </div>
                <div className="mt-12 max-w-4xl mx-auto">
                   <Card className="overflow-hidden shadow-2xl">
                     <div className="aspect-video relative group">
                        {vslImage && (
                            <Image 
                                src={vslImage.imageUrl}
                                alt={vslImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={vslImage.imageHint}
                            />
                        )}
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <Button variant="ghost" className="h-24 w-24 rounded-full bg-white/30 backdrop-blur-sm group-hover:bg-white/50 transition-all">
                                <Video className="h-12 w-12 text-white" />
                            </Button>
                        </div>
                     </div>
                   </Card>
                </div>
            </div>
        </section>


        {/* 5. BLOCO DE APRESENTAÇÃO DA SOLUÇÃO */}
        <section id="solution" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-headline text-3xl md:text-4xl">
                  A Rotina 3-3-3: A solução simples que vai te trazer alívio.
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Esqueça a complexidade. A Rotina 3-3-3 é uma sequência
                  simples que organiza o dia do seu bebê, trazendo a
                  previsibilidade que vocês tanto precisam para reduzir os
                  despertares noturnos.
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <span>
                      <span className="font-bold">Mais previsibilidade no dia a dia.</span>
                      <p className="text-muted-foreground">Saiba o que esperar e recupere a sensação de controle.</p>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <span>
                      <span className="font-bold">Redução significativa dos despertares.</span>
                      <p className="text-muted-foreground">Noites mais tranquilas para você e seu bebê.</p>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                     <span>
                        <span className="font-bold">Mais tempo e paz para você.</span>
                        <p className="text-muted-foreground">Recupere sua energia e bem-estar emocional.</p>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-secondary rounded-lg p-8 shadow-lg">
                 <ProgressTrackerDemo />
              </div>
            </div>
          </div>
        </section>

        {/* 6. BLOCO “COMO FUNCIONA” */}
        <section id="how-it-works" className="py-16 md:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headline text-3xl md:text-4xl">Como a Rotina 3-3-3 funciona na prática?</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">É um método de 3 passos simples, criado para ser aplicado hoje mesmo, sem complicações.</p>
                </div>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {howItWorksSteps.map((step, index) => (
                        <Card key={step.title}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-4">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">{index + 1}</span>
                                    <span className="font-headline text-xl">{step.title}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{step.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>


        {/* 7. BLOCO DE AUTORIDADE HUMANA */}
        <section id="author" className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-3 gap-12 items-center">
                    <div className="md:col-span-1">
                        {authorImage && (
                            <Image 
                                src={authorImage.imageUrl}
                                alt={authorImage.description}
                                width={400}
                                height={400}
                                className="rounded-full aspect-square object-cover mx-auto shadow-lg"
                                data-ai-hint={authorImage.imageHint}
                            />
                        )}
                    </div>
                    <div className="md:col-span-2">
                        <h2 className="font-headline text-3xl md:text-4xl">Eu não sou uma especialista. Sou uma mãe que esteve no seu lugar.</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">Meu nome é [Seu Nome], e eu sei exatamente como é contar os minutos para o próximo despertar. Eu criei a Rotina 3-3-3 no auge do meu desespero, depois de tentar de tudo. Não tenho diplomas em sono, mas tenho centenas de noites mal dormidas e a experiência real que me levou a uma solução que funciona de verdade, porque nasceu da prática, não da teoria.</p>
                        <p className="mt-4 text-muted-foreground md:text-lg">Meu objetivo não é te transformar em uma expert, mas te dar a ferramenta que me salvou. Um método simples que devolve a paz e a previsibilidade que tanto precisamos.</p>
                    </div>
                </div>
            </div>
        </section>


        {/* 8. BLOCO DE PROVA SOCIAL REALISTA */}
        <section id="testimonials" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Mães que encontraram alívio
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Veja relatos de quem já se sentiu como você e hoje tem noites mais tranquilas.
              </p>
            </div>
            <Testimonials />
          </div>
        </section>

        {/* 9. BLOCO PRA QUEM É / PRA QUEM NÃO É */}
        <section id="for-whom" className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="p-6 md:p-8 bg-green-50 border-green-200">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl text-green-900">Para quem é a Rotina 3-3-3?</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-green-800">
                             <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                                <span>Mães que se sentem exaustas e sobrecarregadas com as noites.</span>
                             </li>
                              <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                                <span>Para quem busca previsibilidade e uma rotina simples de aplicar.</span>
                             </li>
                              <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                                <span>Mães de bebês de 0 a 24 meses que acordam várias vezes à noite.</span>
                             </li>
                              <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                                <span>Para quem quer uma solução prática, sem promessas milagrosas.</span>
                             </li>
                        </CardContent>
                    </Card>
                    <Card className="p-6 md:p-8 bg-red-50 border-red-200">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl text-red-900">Para quem NÃO é?</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-red-800">
                             <li className="flex items-start gap-3">
                                <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                                <span>Para quem busca uma fórmula mágica para o bebê dormir 12 horas seguidas.</span>
                             </li>
                             <li className="flex items-start gap-3">
                                <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                                <span>Para quem não está disposta a aplicar uma rotina com consistência.</span>
                             </li>
                             <li className="flex items-start gap-3">
                                <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                                <span>Para quem procura conselhos médicos ou diagnósticos.</span>
                             </li>
                             <li className="flex items-start gap-3">
                                <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                                <span>Para quem acredita em métodos de “treinamento de sono” rígidos.</span>
                             </li>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* BLOCO BÔNUS: AI PLAYGROUND - Mantido como um bônus */}
        <section id="ai-features" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                BÔNUS: Sua assistente de sono particular com Inteligência Artificial
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Além do método, você terá acesso a uma ferramenta de IA para otimizar sua rotina e prever possíveis interrupções do sono do seu bebê.
              </p>
            </div>
            <div className="mt-12 max-w-4xl mx-auto">
              <AiPlayground />
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section id="cta" className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="font-headline text-3xl md:text-4xl">
              Chega de noites em claro. Comece a mudança hoje.
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-primary-foreground/80">
              Você não está comprando um curso, está investindo em alívio. Recupere
              suas noites de sono e a sua tranquilidade por um valor simbólico.
            </p>
             <div className="mt-8 bg-white/20 p-6 rounded-lg max-w-md mx-auto text-center">
                <p className="font-headline text-xl text-white">Acesso imediato por apenas:</p>
                <p className="text-5xl font-bold text-white my-2">R$ 29,90</p>
                <p className="text-white/80 text-sm">Pagamento único. Acesso vitalício.</p>
            </div>
            <div className="mt-8">
              <Button
                size="lg"
                variant="secondary"
                className="font-headline tracking-wide bg-white text-primary hover:bg-white/90 transform hover:scale-105 transition-transform text-lg"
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
