import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    id: 1,
    name: 'Juliana P.',
    avatarId: 'testimonial-mother-1',
    text: 'Eu estava no meu limite, achei que não ia aguentar. A rotina mudou TUDO. O Lucas agora dorme 5 horas seguidas. É um milagre!',
  },
  {
    id: 2,
    name: 'Fernanda L.',
    avatarId: 'testimonial-mother-2',
    text: 'Funciona mesmo! A Beatriz agora dorme a noite toda. Inacreditável! Obrigada por me devolver a paz.',
  },
  {
    id: 3,
    name: 'Carla S.',
    avatarId: 'testimonial-mother-3',
    text: 'O melhor é a previsibilidade. Eu sei o que esperar e não me sinto mais perdida. Recomendo para todas as mães.',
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
          <Card key={testimonial.id} className="flex flex-col">
            <CardContent className="pt-6 flex-1 flex flex-col">
              <p className="text-muted-foreground flex-1">"{testimonial.text}"</p>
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
