'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Sparkles, Bot } from 'lucide-react';

import { getRoutineSuggestions, getDisruptionForecast, type AiState } from '@/app/actions';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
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
    <Button type="submit" disabled={pending}>
      {pending ? 'Gerando...' : children}
    </Button>
  );
}

export function AiPlayground() {
  const initialRoutineState: AiState = { formId: 'routine-optimization' };
  const initialForecastState: AiState = { formId: 'disruption-forecast' };

  const [routineState, routineFormAction] = useFormState(
    getRoutineSuggestions,
    initialRoutineState
  );
  const [forecastState, forecastFormAction] = useFormState(
    getDisruptionForecast,
    initialForecastState
  );
  
  const routineResult = routineState.formId === 'routine-optimization' ? routineState.result : null;
  const routineError = routineState.formId === 'routine-optimization' ? routineState.error : null;
  
  const forecastResult = forecastState.formId === 'disruption-forecast' ? forecastState.result : null;
  const forecastError = forecastState.formId === 'disruption-forecast' ? forecastState.error : null;


  return (
    <Tabs defaultValue="optimization" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="optimization">
          <Sparkles className="mr-2 h-4 w-4" /> Otimização de Rotina
        </TabsTrigger>
        <TabsTrigger value="forecast">
          <Bot className="mr-2 h-4 w-4" /> Previsão de Interrupções
        </TabsTrigger>
      </TabsList>
      <TabsContent value="optimization">
        <Card>
          <form action={routineFormAction}>
            <CardHeader>
              <CardTitle>Otimização de Rotina com IA</CardTitle>
              <CardDescription>
                Descreva a rotina atual do seu bebê e nossa IA irá sugerir
                otimizações para melhorar as noites de sono.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="babyAgeMonths">Idade do bebê (meses)</Label>
                <Input
                  id="babyAgeMonths"
                  name="babyAgeMonths"
                  type="number"
                  placeholder="Ex: 4"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentSleepPatterns">
                  Padrões de sono atuais
                </Label>
                <Textarea
                  id="currentSleepPatterns"
                  name="currentSleepPatterns"
                  placeholder="Ex: Acorda a cada 2 horas, sonecas de 30 minutos..."
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="establishedRoutine">Rotina estabelecida</Label>
                <Textarea
                  id="establishedRoutine"
                  name="establishedRoutine"
                  placeholder="Ex: Acorda às 7h, primeira soneca às 9h..."
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <p className="text-sm text-muted-foreground">Potencializado por IA</p>
              <SubmitButton>
                <Sparkles className="mr-2 h-4 w-4" /> Gerar Sugestões
              </SubmitButton>
            </CardFooter>
          </form>
          {routineError && (
            <div className="p-4 pt-0">
                <Alert variant="destructive">
                    <AlertTitle>Erro</AlertTitle>
                    <AlertDescription>{routineError}</AlertDescription>
                </Alert>
            </div>
          )}
          {routineResult && (
             <div className="p-4 pt-0">
                <Card className="bg-secondary">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg"><Bot /> Sugestões da IA</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-bold text-foreground">Otimizações Sugeridas:</h3>
                            <p className="text-muted-foreground whitespace-pre-wrap">{routineResult.suggestedOptimizations}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">Justificativa:</h3>
                            <p className="text-muted-foreground whitespace-pre-wrap">{routineResult.rationale}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
          )}
        </Card>
      </TabsContent>
      <TabsContent value="forecast">
        <Card>
          <form action={forecastFormAction}>
            <CardHeader>
              <CardTitle>Previsão de Interrupções com IA</CardTitle>
              <CardDescription>
                Forneça detalhes da rotina e histórico para a IA prever
                possíveis interrupções no sono.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="routineDetails">Detalhes da rotina</Label>
                <Textarea
                  id="routineDetails"
                  name="routineDetails"
                  placeholder="Ex: Hora de dormir às 19h, última mamada às 18:30..."
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="historicalData">
                  Histórico de sono e interrupções
                </Label>
                <Textarea
                  id="historicalData"
                  name="historicalData"
                  placeholder="Ex: Ontem acordou às 23h e 3h. Geralmente resmunga por volta da meia-noite..."
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <p className="text-sm text-muted-foreground">Potencializado por IA</p>
              <SubmitButton>
                <Bot className="mr-2 h-4 w-4" /> Gerar Previsão
              </SubmitButton>
            </CardFooter>
          </form>
          {forecastError && (
             <div className="p-4 pt-0">
                <Alert variant="destructive">
                    <AlertTitle>Erro</AlertTitle>
                    <AlertDescription>{forecastError}</AlertDescription>
                </Alert>
            </div>
          )}
          {forecastResult && (
            <div className="p-4 pt-0">
                <Card className="bg-secondary">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg"><Bot /> Previsão da IA</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-bold text-foreground">Interrupções Potenciais:</h3>
                            <p className="text-muted-foreground whitespace-pre-wrap">{forecastResult.potentialDisruptions}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">Recomendações:</h3>
                            <p className="text-muted-foreground whitespace-pre-wrap">{forecastResult.recommendations}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
          )}
        </Card>
      </TabsContent>
    </Tabs>
  );
}
