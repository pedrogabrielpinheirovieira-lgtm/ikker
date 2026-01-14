'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Bot, Sparkles } from 'lucide-react';

import { getTroubleshootingTips, type AiState } from '@/app/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? 'Gerando Dicas...' : children}
    </Button>
  );
}

export function AiPlaygroundTroubleshoot() {
  const initialState: AiState = { formId: 'troubleshooting' };
  const [state, formAction] = useFormState(getTroubleshootingTips, initialState);

  return (
    <Card className="w-full border-primary border-2 shadow-xl">
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            Solução de Problemas com IA
          </CardTitle>
          <CardDescription>
            Descreva o desafio que está enfrentando e a nossa IA irá gerar
            sugestões personalizadas para ajustar a sua rotina.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="babyAgeMonths">Idade do bebê (meses)</Label>
              <Input
                id="babyAgeMonths"
                name="babyAgeMonths"
                type="number"
                placeholder="Ex: 6"
                required
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="currentRoutine">Rotina atual (resumo)</Label>
              <Input
                id="currentRoutine"
                name="currentRoutine"
                placeholder="Ex: Acorda às 7h, sonecas às 9h, 13h, 17h..."
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="disruptions">
              Descreva a principal dificuldade ou interrupção
            </Label>
            <Textarea
              id="disruptions"
              name="disruptions"
              placeholder="Ex: 'Meu bebê sempre acorda chorando por volta das 2 da manhã e custa a voltar a dormir.' ou 'As sonecas durante o dia são muito curtas, no máximo 30 minutos.'"
              required
              rows={4}
            />
          </div>
        </CardContent>
        <CardFooter className="flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <p className="text-sm text-muted-foreground">Potencializado por Inteligência Artificial</p>
          <SubmitButton>
            <Sparkles className="mr-2 h-4 w-4" /> Gerar Dicas
          </SubmitButton>
        </CardFooter>
      </form>
      {state.error && state.formId === 'troubleshooting' && (
        <div className="p-4 pt-0">
          <Alert variant="destructive">
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        </div>
      )}
      {state.result && state.formId === 'troubleshooting' && (
        <div className="p-6 pt-0">
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bot /> Sugestões da IA
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-foreground">
                  Dicas para Solucionar o Problema:
                </h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {state.result.troubleshootingTips}
                </p>
              </div>
              {state.result.rationale && (
                 <div>
                    <h3 className="font-bold text-foreground">Justificativa:</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{state.result.rationale}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </Card>
  );
}
