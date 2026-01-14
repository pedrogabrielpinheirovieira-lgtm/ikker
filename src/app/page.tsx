import Image from 'next/image';
import {
  Baby,
  CheckCircle2,
  HeartHandshake,
  Lightbulb,
  Moon,
  ShieldCheck,
  Siren,
  ThumbsUp,
  Users2,
  Video,
  X,
  XCircle,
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
import { Testimonials } from '@/components/landing/testimonials';
import { AiPlaygroundTroubleshoot } from '@/components/landing/ai-playground-troubleshoot';

const empathyPoints = [
  {
    title: 'Noites em Claro',
    description: 'Acordando tantas vezes que você já perdeu a conta?',
    icon: <Moon className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Solidão na Madrugada',
    description: 'Sentindo que só você está acordada no mundo inteiro?',
    icon: <Users2 className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Culpa Constante',
    description: 'Se perguntando "onde foi que eu errei?"',
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Exaustão Emocional',
    description: 'A paciência acabou e a frustração tomou conta?',
    icon: <Siren className="h-8 w-8 text-primary" />,
  },
];

const howItWorksSteps = [
  {
    title: '1. Preparação da Noite',
    description:
      'Aprenda a criar um ambiente calmo e previsível que sinaliza para o bebê a hora de descansar, sem rituais complexos.',
  },
  {
    title: '2. Sequência Previsível',
    description:
      'Siga uma sequência simples de 3 passos que organiza a noite e reduz a confusão dos despertares. Você saberá sempre a próxima etapa.',
  },
  {
    title: '3. Ação na Madrugada',
    description:
      'Saiba exatamente o que fazer quando o bebê acordar, sem desespero e com a confiança de quem está no controle.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'mother-baby-night'
  );
  const authorImage = PlaceHolderImages.find(
    (img) => img.id === 'author-photo'
  );
  const vslImage = PlaceHolderImages.find((img) => img.id === 'vsl-placeholder');
  const beforeAfterImage = PlaceHolderImages.find(
    (img) => img.id === 'before-after-baby'
  );
  const noCryImage = PlaceHolderImages.find((img) => img.id === 'no-cry');

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* 1. PRIMEIRA DOBRA */}
        <section className="relative w-full bg-secondary pb-12 pt-28 md:pt-40">
          <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <div className="max-w-4xl mx-auto">
              {heroImage && (
                <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl mb-8">
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                    priority
                  />
                  <div className="absolute inset-0 bg-black/30"></div>
                </div>
              )}

              <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl tracking-tight">
                Se o seu bebê acorda toda madrugada, o problema não é você — é a
                falta de uma rotina clara.
              </h1>
              <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                Uma rotina noturna simples para reduzir o caos da noite e
                devolver a previsibilidade para mães exaustas.
              </p>
            </div>
          </div>
        </section>

        {/* VSL Section */}
        <section id="vsl" className="py-12 md:py-16 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-headline text-2xl md:text-3xl text-primary">
                Assista antes de desistir — isso pode mudar suas noites.
              </h2>
            </div>
            <div className="mt-8 max-w-4xl mx-auto">
              <Card className="overflow-hidden shadow-2xl">
                <div className="aspect-video relative group bg-black">
                  {vslImage && (
                    <Image
                      src={vslImage.imageUrl}
                      alt={vslImage.description}
                      fill
                      className="object-cover opacity-80"
                      data-ai-hint={vslImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button
                      variant="ghost"
                      className="h-24 w-24 rounded-full bg-white/30 backdrop-blur-sm group-hover:bg-white/50 transition-all"
                    >
                      <Video className="h-12 w-12 text-white" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
            <div className="mt-8 text-center">
              <Button
                size="lg"
                className="font-headline tracking-wide text-lg h-14 px-10 animate-pulse"
              >
                Quero Sair do Caos Noturno Agora
              </Button>
            </div>
          </div>
        </section>

        {/* 2. BLOCO DE IDENTIFICAÇÃO PROFUNDA */}
        <section id="empathy" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Se a sua noite se parece com isso, você não está sozinha.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Milhares de mães passam exatamente pela mesma angústia, em
                silêncio, achando que a culpa é delas.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {empathyPoints.map((point) => (
                <Card
                  key={point.title}
                  className="text-center border-2 border-transparent transition-all"
                >
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      {point.icon}
                    </div>
                    <CardTitle className="font-headline mt-4 text-xl">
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

        {/* 3. BLOCO DE QUEBRA DE CULPA */}
        <section id="guilt-breaker" className="py-12 md:py-20 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <Lightbulb className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="font-headline text-3xl md:text-4xl">
                O problema não é você, nem o seu bebê. O problema é a falta de
                um plano.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Você já ouviu de tudo: “deixa chorar”, “é só uma fase”,
                “aproveita que passa rápido”. A verdade é que o caos noturno não
                é sua culpa. A falta de uma rotina clara e previsível é o que
                gera a exaustão e a insegurança. É como dirigir em uma estrada
                escura, sem farol e sem mapa. A boa notícia? Existe um caminho
                simples para ligar a luz.
              </p>
            </div>
          </div>
        </section>

        {/* 4. BLOCO VISUAL (ANTES E DEPOIS) */}
        <section id="before-after" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Imagine ter previsibilidade em vez de caos
              </h2>
            </div>
            <div className="mt-12 max-w-4xl mx-auto">
              <Card className="overflow-hidden shadow-lg">
                {beforeAfterImage && (
                  <div className="relative aspect-[16/9] md:aspect-[2/1]">
                    <Image
                      src={beforeAfterImage.imageUrl}
                      alt={beforeAfterImage.description}
                      fill
                      className="object-cover"
                      data-ai-hint={beforeAfterImage.imageHint}
                    />
                    <div className="absolute inset-0 grid grid-cols-2">
                      <div className="p-6 bg-gradient-to-r from-black/80 to-black/50 flex flex-col justify-center">
                        <h3 className="font-headline text-2xl md:text-3xl text-white">
                          ANTES
                        </h3>
                        <p className="text-white/80 mt-2">
                          Noites sem previsibilidade. Cansaço, choro e
                          desespero.
                        </p>
                      </div>
                      <div className="p-6 bg-gradient-to-l from-black/10 to-transparent flex flex-col justify-center items-end text-right">
                        <h3 className="font-headline text-2xl md:text-3xl text-white">
                          DEPOIS
                        </h3>
                        <p className="text-white/80 mt-2">
                          Rotina clara. Mais previsibilidade. Menos caos
                          emocional.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </section>

        {/* 5. BLOCO DE DIFERENCIAÇÃO */}
        <section id="differentiation" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="order-2 md:order-1">
                <h2 className="font-headline text-3xl md:text-4xl">
                  Isso NÃO é sobre deixar seu bebê chorando.
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Esqueça os métodos que te fazem sentir mal. A Rotina 3-3-3 foi
                  criada para dar segurança e colo, tanto para o bebê quanto
                  para a mãe.
                </p>
                <p className="mt-4 text-muted-foreground md:text-lg font-semibold">
                  Neste método, não existe técnica de abandono emocional. A
                  prioridade é acalmar o bebê e dar segurança à mãe, para que
                  ambos possam descansar.
                </p>
              </div>
              <div className="order-1 md:order-2">
                {noCryImage && (
                  <Image
                    src={noCryImage.imageUrl}
                    alt={noCryImage.description}
                    width={500}
                    height={400}
                    className="rounded-lg object-cover mx-auto shadow-xl"
                    data-ai-hint={noCryImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 6. BLOCO DE APRESENTAÇÃO DA SOLUÇÃO */}
        <section id="solution" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                A Rotina 3-3-3: O alívio que cabe em 3 passos simples.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                É uma sequência prática, sem complexidade, que organiza a noite
                do seu bebê e devolve o controle para você. Um plano claro para
                que você saiba exatamente o que fazer, etapa por etapa.
              </p>
            </div>
          </div>
        </section>

        {/* 7. BLOCO “COMO FUNCIONA” */}
        <section id="how-it-works" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Como a Rotina 3-3-3 funciona na prática?
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                É um método de 3 passos simples, criado para ser aplicado hoje
                mesmo, sem complicações.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {howItWorksSteps.map((step) => (
                <Card key={step.title}>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      {step.title}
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

        {/* 8. BLOCO DE AUTORIDADE HUMANA */}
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
                <h2 className="font-headline text-3xl md:text-4xl">
                  Eu não sou uma especialista. Sou uma mãe que esteve no seu
                  lugar.
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Meu nome é [Seu Nome], e eu sei exatamente o que é contar os
                  minutos para o próximo despertar. Eu criei a Rotina 3-3-3 no
                  auge do meu desespero, depois de tentar de tudo. Não tenho
                  diplomas em sono, mas tenho centenas de noites mal dormidas e
                  a experiência real que me levou a uma solução que funciona de
                  verdade, porque nasceu da prática, não da teoria.
                </p>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Meu objetivo não é te transformar em uma expert, mas te dar a
                  ferramenta que me salvou. Um método simples que devolve a paz
                  e a previsibilidade que tanto precisamos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. BLOCO DE PROVA SOCIAL REALISTA */}
        <section id="testimonials" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Mães que encontraram alívio (e não um milagre)
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Veja relatos de quem já se sentiu como você e hoje tem noites
                mais tranquilas porque ganhou clareza e previsibilidade.
              </p>
            </div>
            <Testimonials />
          </div>
        </section>

        {/* 10. BLOCO PRA QUEM É / PRA QUEM NÃO É */}
        <section id="for-whom" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6 md:p-8 bg-green-50/50 border-green-200">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-green-900 flex items-center gap-3">
                    <ThumbsUp className="h-8 w-8" /> Para quem é a Rotina 3-3-3?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-green-800">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-green-600 mt-1 flex-shrink-0"
                    />
                    <span>
                      Para mães que se sentem <b>exaustas e sobrecarregadas</b>{' '}
                      com as noites.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-green-600 mt-1 flex-shrink-0"
                    />
                    <span>
                      Para quem busca <b>previsibilidade</b> e uma rotina
                      simples de aplicar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-green-600 mt-1 flex-shrink-0"
                    />
                    <span>
                      Para mães de bebês de 0 a 24 meses que acordam{' '}
                      <b>várias vezes à noite.</b>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-green-600 mt-1 flex-shrink-0"
                    />
                    <span>
                      Para quem quer uma solução <b>prática e realista</b>, sem
                      promessas milagrosas.
                    </span>
                  </li>
                </CardContent>
              </Card>
              <Card className="p-6 md:p-8 bg-red-50/50 border-red-200">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-red-900 flex items-center gap-3">
                    <XCircle className="h-8 w-8" /> Para quem NÃO é?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-red-800">
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                    <span>
                      Para quem busca uma <b>fórmula mágica</b> para o bebê
                      dormir 12 horas seguidas.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                    <span>
                      Para quem <b>não está disposta a aplicar</b> uma rotina com
                      consistência.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                    <span>
                      Para quem procura <b>conselhos médicos</b> ou
                      diagnósticos complexos.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                    <span>
                      Para quem acredita em métodos de “treinamento de sono”{' '}
                      <b>rígidos e de abandono.</b>
                    </span>
                  </li>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 11. BLOCO DE OFERTA */}
        <section id="offer" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                Tenha acesso imediato ao alívio que você precisa
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Você não está comprando um curso, está investindo em alívio.
                Recupere suas noites de sono e sua tranquilidade por um valor
                simbólico.
              </p>
              <Card className="mt-8 max-w-md mx-auto p-6 bg-card shadow-2xl">
                <p className="text-muted-foreground line-through">
                  De <span className="font-bold">R$ 379,00</span> por
                </p>
                <p className="font-headline text-primary text-6xl my-2">
                  R$ 37,90
                </p>
                <p className="text-muted-foreground">
                  Pagamento único. Acesso vitalício.
                </p>
                <p className="mt-4 font-semibold text-foreground">
                  Menos do que o valor de um café por dia para ter suas noites
                  de volta.
                </p>
                <Button
                  size="lg"
                  className="w-full mt-6 font-headline tracking-wide h-12 text-lg"
                >
                  Quero Acesso Imediato à Rotina 3-3-3
                </Button>
              </Card>
            </div>
          </div>
        </section>
        
        {/* BLOCO BÔNUS: AI PLAYGROUND - Mantido como um bônus */}
        <section id="ai-features" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl">
                BÔNUS EXCLUSIVO: Sua assistente de sono particular com Inteligência Artificial
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Está com uma dificuldade específica? Use nossa ferramenta de IA para receber dicas personalizadas e solucionar problemas na sua rotina.
              </p>
            </div>
            <div className="mt-12 max-w-4xl mx-auto">
              <AiPlaygroundTroubleshoot />
            </div>
          </div>
        </section>

        {/* 12. BLOCO DE GARANTIA */}
        <section id="guarantee" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto grid md:grid-cols-3 items-center gap-8 text-center md:text-left">
              <div className="md:col-span-1 flex justify-center">
                <ShieldCheck className="h-32 w-32 text-primary" />
              </div>
              <div className="md:col-span-2">
                <h2 className="font-headline text-3xl md:text-4xl">
                  Seu risco é zero.
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Eu confio tanto no alívio que a Rotina 3-3-3 pode te trazer
                  que eu assumo todo o risco. Se em 7 dias você sentir que
                  isso não é para você, por qualquer motivo, basta me enviar um
                  único e-mail e eu devolvo 100% do seu dinheiro. Sem
                  perguntas, sem burocracia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 13. BLOCO FINAL EMOCIONAL (CTA FINAL) */}
        <section
          id="final-cta"
          className="py-16 md:py-24 bg-primary text-primary-foreground"
        >
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="font-headline text-3xl md:text-4xl">
              Você não é uma mãe ruim. Você só precisava de orientação.
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
              Chega de noites em claro, chega de culpa. A decisão de ter mais
              previsibilidade e menos caos está a um clique de distância.
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                variant="secondary"
                className="font-headline tracking-wide bg-white text-primary hover:bg-white/90 transform hover:scale-105 transition-transform text-lg h-14 px-10"
              >
                Quero Organizar Minhas Noites Agora
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

