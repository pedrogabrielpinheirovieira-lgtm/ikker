'use client';

import Image from 'next/image';
import Link from 'next/link';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Footer } from '@/components/landing/footer';
import { VSLPlayer } from '@/components/landing/vsl-player';
import { ShieldCheck, Trophy, Users } from 'lucide-react';

const handleCheckoutClick = () => {
  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'InitiateCheckout');
  }
};

export default function Home() {
  const authorPhoto = PlaceHolderImages.find((img) => img.id === 'author-photo');
  const originalAuthorPhoto = PlaceHolderImages.find((img) => img.id === 'original-author-photo');


  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-red-900/80 via-black to-black py-4 text-white">
          <div className="container mx-auto flex flex-col items-center gap-6 px-4 text-center md:px-6">
             <Image
                src="https://i.imgur.com/klVSgC6.png"
                alt="Night Guardian Logo"
                width={150}
                height={40}
                className="object-contain"
              />
            <h1 className="font-headline text-3xl tracking-tight text-white drop-shadow-md md:text-4xl lg:text-5xl">
              A rotina que pode ajudar seu bebê a<br />
              <span className="text-red-400 drop-shadow-lg">
                Dormir Até 12 HORAS
              </span>{' '}
              POR NOITE
            </h1>
            
            <div className="w-full max-w-sm">
              <VSLPlayer />
            </div>

            <p className="text-lg text-white">
              O passo a passo da rotina que organiza a noite do seu bebê e devolve sua paz.
            </p>

            <div className="w-full max-w-2xl">
              <Link href="#offer-section" className="w-full" onClick={handleCheckoutClick}>
                <Button size="lg" className="h-14 w-full text-base font-bold bg-primary hover:bg-primary/90 md:text-lg">
                  QUERO SAIR DO CAOS NOTURNO AGORA
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Guilt Break Section */}
        <section className="py-12 md:py-24 bg-secondary">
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

        {/* Social Proof Section */}
        <section className="py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="font-headline text-3xl tracking-tight">
                Não é sobre fazer o <span className="text-primary">bebê dormir</span>. É sobre você ter paz.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Uma sequência simples que organiza a noite do seu bebê e tira você do improviso da madrugada.
              </p>
            </div>
            <div className="mt-12 mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-4">
              <Image src="https://i.imgur.com/anf7k9C.png" alt="Prova social 1" width={500} height={500} className="w-full rounded-lg shadow-md" />
              <Image src="https://i.imgur.com/MZrnhBI.png" alt="Prova social 2" width={500} height={500} className="w-full rounded-lg shadow-md" />
            </div>
          </div>
        </section>
        
        {/* Offer Section */}
        <section id="offer-section" className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <Card className="mx-auto max-w-3xl text-center p-8 md:p-12 border-2 border-primary shadow-2xl">
              <h2 className="font-headline text-3xl md:text-4xl tracking-tight">Tenha acesso a noites mais tranquilas</h2>
               <p className="mt-4 text-lg text-muted-foreground">Menos do que o preço de uma noite em claro tentando de tudo.</p>
              <div className="my-8">
                 <p className="text-2xl text-red-500 line-through">De R$279</p>
                 <p className="text-5xl md:text-6xl font-bold text-primary">Por apenas R$27,90</p>
                 <p className="mt-2 text-muted-foreground">(Acesso vitalício)</p>
              </div>
              <Link href="https://sun.eduzz.com/60EEPXGD03" target="_blank" rel="noopener noreferrer" className="w-full" onClick={handleCheckoutClick}>
                <Button size="lg" className="w-full h-14 text-lg md:text-xl font-bold bg-primary hover:bg-primary/90">
                  ACESSAR ROTINA 3-3-3
                </Button>
              </Link>
            </Card>
          </div>
        </section>

        {/* Human Authority Section */}
        {authorPhoto && (
            <section className="py-12 md:py-24 bg-secondary">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-4xl flex flex-col items-center gap-8 text-center">
                        <Image src={authorPhoto.imageUrl} alt="Foto da autora" width={150} height={150} className="rounded-full object-cover shadow-lg" data-ai-hint={authorPhoto.imageHint} />
                        <div>
                            <h2 className="font-headline text-3xl tracking-tight text-red-700">Criado por uma mãe, para mães.</h2>
                            <h3 className="mt-4 font-headline text-4xl tracking-tight">
                                Vou te ensinar passo a passo da <span className="text-primary">ROTINA 3-3-3</span>
                            </h3>
                        </div>
                         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-center border-t-2 border-primary/50 pt-8 w-full max-w-2xl">
                            <div className="flex flex-col items-center gap-2">
                                <Trophy className="w-10 h-10 text-primary" />
                                <p className="text-lg text-foreground">A rotina que é referência no país.</p>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <Users className="w-10 h-10 text-primary" />
                                <p className="text-lg text-foreground">+ de <span className="font-bold">5.000 mães</span> em todo o Brasil já transformaram suas noites.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )}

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

        {/* New Image and CTA Section */}
        <section className="py-12 md:py-24 bg-card">
          <div className="container mx-auto flex flex-col items-center gap-6 px-4 md:px-6">
            <div className="w-full max-w-2xl">
              <Link href="#offer-section" className="w-full" onClick={handleCheckoutClick}>
                <Button
                  size="lg"
                  className="h-14 w-full text-base md:text-lg font-bold bg-red-600 hover:bg-red-700 text-white"
                >
                  Quero organizar a noite do meu bebê AGORA
                </Button>
              </Link>
            </div>
            {originalAuthorPhoto && (
              <div className="mx-auto w-full max-w-4xl mt-6">
                <Image
                  src={originalAuthorPhoto.imageUrl}
                  alt="Foto da autora"
                  width={400}
                  height={533}
                  layout="responsive"
                  className="rounded-lg shadow-lg"
                />
              </div>
            )}
          </div>
        </section>

        {/* Guarantee Section */}
        <section className="py-12 md:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-4">
                     <ShieldCheck className="w-16 h-16 text-primary" />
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
                <Link href="#offer-section" className="w-full max-w-md" onClick={handleCheckoutClick}>
                   <Button size="lg" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90">
                      QUERO ORGANIZAR MINHAS NOITES AGORA
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
