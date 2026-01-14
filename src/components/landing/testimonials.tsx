import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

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

export function Testimonials() {
  return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map((testimonial) => {
        const avatarImage = PlaceHolderImages.find(
          (img) => img.id === testimonial.avatarId
        );
        return (
          <Card key={testimonial.id} className="flex flex-col bg-card">
            <CardContent className="pt-6 flex-1 flex flex-col">
              <div className="flex text-yellow-400 mb-2">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <blockquote className="text-muted-foreground flex-1">"{testimonial.text}"</blockquote>
              <div className="mt-4 flex items-center gap-4">
                <Avatar>
                  {avatarImage && (
                    <AvatarImage
                      src={avatarImage.imageUrl}
                      alt={testimonial.name}
                      data-ai-hint={avatarImage.imageHint}
                    />
                  )}
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">Mãe Verificada</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
