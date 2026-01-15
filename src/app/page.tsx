import Image from 'next/image';
import { Check, X } from 'lucide-react';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Footer } from '@/components/landing/footer';
import { VSLPlayer } from '@/components/landing/vsl-player';
import { AiPlaygroundTroubleshoot } from '@/components/landing/ai-playground-troubleshoot';

const testimonials = [
  {
    id: 1,
    name: 'Juliana P.',
    avatarId: 'testimonial-mother-1',
    text: 'Eu estava no meu limite. Achei que não ia aguentar. A rotina 3-3-3 não fez milagre, mas me deu PREVISIBILIDADE. Saber o que esperar já aliviou 80% do meu cansaço. O Lucas agora emenda 4, 5 horas de sono. Para mim, isso é tudo.',
  },
  {
    id: 2,
    name: 'Fernanda L.',
    avatarId: 'testimonial-mother-2',
    text: 'Eu só precisava de um norte. A Rotina 3-3-3 me deu isso. A Beatriz ainda acorda, mas agora eu sei o que fazer, não entro mais em pânico. A sensação de ter o controle de volta não tem preço. Funciona mesmo!',
  },
  {
    id: 3,
    name: 'Carla S.',
    avatarId: 'testimonial-mother-3',
    text: 'O melhor é a clareza. Eu sei o que esperar e não me sinto mais perdida ou culpada quando ele acorda. A gente se ajusta e volta a dormir. Simples assim. Recomendo para todas as mães que estão se sentindo sozinhas nessa.',
  },
];

const ForSection = ({
  title,
  items,
  icon: Icon,
  variant,
}: {
  title: string;
  items: string[];
  icon: React.ElementType;
  variant: 'pro' | 'con';
}) => {
  const iconColor =
    variant === 'pro' ? 'text-green-500' : 'text-destructive';
  return (
    <div
      className={`rounded-lg border-2 p-6 ${
        variant === 'pro' ? 'border-green-500' : 'border-destructive'
      }`}
    >
      <h3 className="mb-4 flex items-center gap-3 text-xl font-bold">
        <Icon className={`h-7 w-7 ${iconColor}`} />
        {title}
      </h3>
      <ul className="space-y-2 text-muted-foreground">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <Icon className={`mt-1 h-4 w-4 flex-shrink-0 ${iconColor}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default function Home() {
  const motherBabyNight = PlaceHolderImages.find(
    (img) => img.id === 'mother-baby-night'
  );
  const authorPhoto = PlaceHolderImages.find((img) => img.id === 'author-photo');
  const beforeAfterBaby = PlaceHolderImages.find(
    (img) => img.id === 'before-after-baby'
  );
  const noCry = PlaceHolderImages.find((img) => img.id === 'no-cry');

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative flex min-h-[550px] flex-col items-center justify-start overflow-hidden pt-12 text-center text-primary-foreground md:min-h-[650px]">
          {motherBabyNight && (
            <Image
              src={motherBabyNight.imageUrl}
              alt={motherBabyNight.description}
              fill
              className="absolute inset-0 h-full w-full object-cover object-center opacity-10"
              data-ai-hint={motherBabyNight.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-destructive/30 via-destructive/60 to-black"></div>
          <div className="container relative z-10 mx-auto px-4 pt-12 md:px-6">
            <Image
              src="https://i.imgur.com/tEcK86m.png"
              alt="Night Guardian Logo"
              width={150}
              height={33}
              className="object-contain mx-auto mb-4"
              priority
            />
            <h1 className="font-headline text-3xl tracking-tight mx-auto max-w-4xl md:text-4xl lg:text-5xl">
              A rotina que pode ajudar seu bebê a{' '}
              <span className="text-red-400 drop-shadow-lg">
                Dormir Até 12 HORAS
              </span>{' '}
              POR NOITE
            </h1>
          </div>
        </section>

        {/* VSL Section */}
        <section className="-mt-64 md:-mt-80 pb-12 md:pb-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <VSLPlayer />
              <p className="mt-6 text-center text-lg text-white">
                O passo a passo da rotina que organiza a noite do seu bebê e devolve sua paz.
              </p>
              <div className="mt-6 flex justify-center">
                <Button size="lg" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90">
                  QUERO SAIR DO CAOS NOTURNO AGORA
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Identification Section */}
        <section className="py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl tracking-tight">
                Se você se sente assim, você não está sozinha.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Acordar de hora em hora, a casa em silêncio, e a única companhia é o cansaço e a sensação de que você está fazendo tudo errado. A culpa pesa, a mente não descansa e cada choro do bebê parece um alarme de que você está falhando.
              </p>
            </div>
          </div>
        </section>
        
        {/* Guilt Break Section */}
        <section className="py-12 md:py-24">
           <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center p-8 bg-card border-2 border-primary rounded-xl shadow-lg">
              <h2 className="font-headline text-3xl tracking-tight text-primary">
                A verdade é: o problema não é você.
              </h2>
              <p className="mt-4 text-xl text-foreground">
                O problema não é o seu bebê. <span className="font-bold">O problema é a falta de uma rotina clara e previsível</span> que traga segurança para vocês dois.
              </p>
            </div>
          </div>
        </section>

        {/* Before & After Section */}
        {beforeAfterBaby && (
          <section className="py-12 md:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
              <div className="mx-auto max-w-5xl">
                <Card className="overflow-hidden shadow-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-6 md:p-8 bg-muted/50">
                      <h3 className="text-2xl font-bold text-destructive">ANTES</h3>
                      <p className="mt-2 text-muted-foreground text-lg">Noites sem previsibilidade. Cansaço, choro e desespero a cada despertar.</p>
                    </div>
                     <div className="relative h-64 md:h-auto">
                        <Image src={beforeAfterBaby.imageUrl} alt="Bebê chorando à noite" fill className="object-cover" data-ai-hint="baby crying" />
                    </div>
                  </div>
                   <div className="grid grid-cols-1 md:grid-cols-2">
                     <div className="relative h-64 md:h-auto order-last md:order-first">
                        <Image src={beforeAfterBaby.imageUrl} alt="Bebê dormindo em paz" fill className="object-cover scale-x-[-1]" data-ai-hint="baby sleeping" />
                    </div>
                    <div className="p-6 md:p-8 bg-card">
                       <h3 className="text-2xl font-bold text-primary">DEPOIS</h3>
                      <p className="mt-2 text-muted-foreground text-lg">Rotina clara. Mais previsibilidade e menos caos emocional para você e seu bebê.</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>
        )}

         {/* AI Troubleshoot Section */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <AiPlaygroundTroubleshoot />
            </div>
          </div>
        </section>
        
        {/* Differentiation Section */}
        {noCry && (
            <section className="py-12 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-4xl grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-lg shadow-xl border">
                        <div className="relative h-64 w-full rounded-lg overflow-hidden">
                             <Image src={noCry.imageUrl} alt="Mãe confortando o bebê" fill className="object-cover" data-ai-hint={noCry.imageHint} />
                        </div>
                        <div className="text-center md:text-left">
                            <h2 className="font-headline text-3xl tracking-tight">Sem choro, com acolhimento.</h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Neste método, não existe técnica de abandono emocional. A prioridade é acalmar o bebê e dar segurança à mãe, construindo uma relação de confiança.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        )}
        
        {/* Solution Presentation Section */}
        <section className="py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl tracking-tight">O que é a Rotina 3-3-3?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                É uma sequência prática e fácil de aplicar que organiza os três pilares da noite do bebê: a <span className="font-bold text-primary">preparação</span>, a <span className="font-bold text-primary">sequência</span> de ações e a <span className="font-bold text-primary">resposta</span> aos despertares. O objetivo é simples: dar a você o controle e a clareza que precisa.
              </p>
            </div>
          </div>
        </section>

        {/* How it works Section */}
        <section className="py-12 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                 <div className="mx-auto max-w-5xl">
                    <h2 className="text-center font-headline text-3xl tracking-tight mb-12">Como a Rotina 3-3-3 funciona na prática?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-primary">Passo 1: Preparação</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Você vai aprender a criar o ambiente ideal e a estabelecer os rituais que sinalizam para o bebê que a hora de dormir está chegando, diminuindo a agitação.</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle className="text-primary">Passo 2: Sequência</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Uma ordem clara de eventos (banho, massagem, mamada) que cria um padrão previsível e ajuda o bebê a entender a transição do dia para a noite.</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle className="text-primary">Passo 3: Ação</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Saber exatamente o que fazer quando o bebê acorda de madrugada, sem entrar em pânico, e como reconduzi-lo ao sono de forma calma e segura.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>

        {/* Human Authority Section */}
        {authorPhoto && (
            <section className="py-12 md:py-24 bg-secondary">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                        <Image src={authorPhoto.imageUrl} alt="Foto da autora" width={150} height={150} className="rounded-full object-cover shadow-lg" data-ai-hint={authorPhoto.imageHint} />
                        <div>
                            <h2 className="font-headline text-3xl tracking-tight">Criado por uma mãe, para mães.</h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Eu não sou médica nem especialista do sono com diplomas na parede. Sou uma mãe que, no auge da exaustão e do desespero, desenvolveu um método que funcionou. A Rotina 3-3-3 nasceu da minha própria necessidade de ordem em meio ao caos.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        )}

        {/* Testimonials Section */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-center font-headline text-3xl tracking-tight mb-12">
              Elas saíram do caos e encontraram previsibilidade
            </h2>
            <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => {
                const avatarImage = PlaceHolderImages.find(
                  (img) => img.id === testimonial.avatarId
                );
                return (
                  <Card key={testimonial.id} className="flex flex-col bg-card shadow-lg">
                    <CardContent className="pt-6 flex-1 flex flex-col">
                      <blockquote className="text-muted-foreground text-base flex-1">
                        "{testimonial.text}"
                      </blockquote>
                      <div className="mt-4 flex items-center gap-4">
                        <Avatar>
                          {avatarImage && (
                            <AvatarImage
                              src={avatarImage.imageUrl}
                              alt={testimonial.name}
                              data-ai-hint={avatarImage.imageHint}
                            />
                          )}
                          <AvatarFallback>
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold text-foreground">
                            {testimonial.name}
                          </p>
                           <p className="text-sm text-muted-foreground">Mãe Verificada</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* For / Not For Section */}
        <section className="py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
              <ForSection
                title="Para quem é a Rotina 3-3-3?"
                icon={Check}
                variant="pro"
                items={[
                  'Para mães exaustas que buscam previsibilidade.',
                  'Para quem precisa de um plano claro para a noite.',
                  'Para quem quer se sentir mais segura e no controle.',
                  'Para quem entende que o foco é a rotina, não um milagre.',
                ]}
              />
              <ForSection
                title="Para quem NÃO é?"
                icon={X}
                variant="con"
                items={[
                  'Para quem busca uma fórmula mágica para o bebê nunca mais acordar.',
                  'Para quem quer aplicar técnicas de deixar o bebê chorando.',
                  'Para quem não está disposta a testar e ajustar uma rotina.',
                  'Para quem procura conselhos médicos.',
                ]}
              />
            </div>
          </div>
        </section>

        {/* Offer Section */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <Card className="mx-auto max-w-3xl text-center p-8 md:p-12 border-2 border-primary shadow-2xl">
              <h2 className="font-headline text-3xl md:text-4xl tracking-tight">Tenha acesso a noites mais tranquilas</h2>
               <p className="mt-4 text-lg text-muted-foreground">Menos do que o preço de uma noite em claro tentando de tudo.</p>
              <div className="my-8">
                 <p className="text-2xl text-muted-foreground line-through">De R$379</p>
                 <p className="text-5xl md:text-6xl font-bold text-primary">Por apenas R$37,90</p>
                 <p className="mt-2 text-muted-foreground">(Acesso vitalício)</p>
              </div>
              <Button size="lg" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90">
                QUERO ACESSO IMEDIATO À ROTINA 3-3-3
              </Button>
            </Card>
          </div>
        </section>
        
        {/* Guarantee Section */}
        <section className="py-12 md:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto max-w-2xl text-center">
                     <h2 className="font-headline text-3xl tracking-tight">Risco Zero para você</h2>
                     <p className="mt-4 text-lg text-muted-foreground">Você tem 7 dias para testar a rotina. Se por qualquer motivo você achar que não é para você, basta pedir o reembolso. Simples assim.</p>
                </div>
            </div>
        </section>

        {/* Final Emotional Section */}
         <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl tracking-tight">Você não é uma mãe ruim. Você só precisava de orientação.</h2>
              <div className="mt-8 flex justify-center">
                 <Button size="lg" className="w-full max-w-md h-14 text-lg font-bold bg-primary hover:bg-primary/90">
                    QUERO ORGANIZAR MINHAS NOITES AGORA
                </Button>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
