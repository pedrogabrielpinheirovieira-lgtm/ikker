'use server';

import {
  routineOptimizationSuggestions,
  type RoutineOptimizationInput,
} from '@/ai/flows/routine-optimization-suggestions';
import {
  predictNightTimeDisruptions,
  type PredictNightTimeDisruptionsInput,
} from '@/ai/flows/night-time-disruption-forecast';
import {
  generateTroubleshootingTips,
  type TroubleshootingInput,
} from '@/ai/flows/personalized-troubleshooting';

export type AiState = {
  result?: any;
  error?: string;
  formId?: string;
};

export async function getRoutineSuggestions(
  prevState: AiState,
  formData: FormData
): Promise<AiState> {
  const babyAgeMonths = Number(formData.get('babyAgeMonths'));
  const currentSleepPatterns = formData.get('currentSleepPatterns') as string;
  const establishedRoutine = formData.get('establishedRoutine') as string;

  if (!babyAgeMonths || !currentSleepPatterns || !establishedRoutine) {
    return {
      error: 'Por favor, preencha todos os campos obrigatórios.',
      formId: 'routine-optimization',
    };
  }

  try {
    const input: RoutineOptimizationInput = {
      babyAgeMonths,
      currentSleepPatterns,
      establishedRoutine,
      feedingTimes: 'N/A no formulário simplificado',
      historicalSleepData: 'N/A no formulário simplificado',
    };
    const result = await routineOptimizationSuggestions(input);
    return { result, formId: 'routine-optimization' };
  } catch (e: any) {
    return {
      error: e.message || 'Ocorreu um erro ao gerar sugestões.',
      formId: 'routine-optimization',
    };
  }
}

export async function getDisruptionForecast(
  prevState: AiState,
  formData: FormData
): Promise<AiState> {
  const routineDetails = formData.get('routineDetails') as string;
  const historicalData = formData.get('historicalData') as string;

  if (!routineDetails || !historicalData) {
    return {
      error: 'Por favor, preencha todos os campos obrigatórios.',
      formId: 'disruption-forecast',
    };
  }

  try {
    const input: PredictNightTimeDisruptionsInput = {
      routineDetails,
      historicalData,
    };
    const result = await predictNightTimeDisruptions(input);
    return { result, formId: 'disruption-forecast' };
  } catch (e: any) {
    return {
      error: e.message || 'Ocorreu um erro ao gerar a previsão.',
      formId: 'disruption-forecast',
    };
  }
}

export async function getTroubleshootingTips(
  prevState: AiState,
  formData: FormData
): Promise<AiState> {
  const babyAgeMonths = Number(formData.get('babyAgeMonths'));
  const disruptions = formData.get('disruptions') as string;
  const currentRoutine = formData.get('currentRoutine') as string;

  if (!babyAgeMonths || !disruptions || !currentRoutine) {
    return {
      error: 'Por favor, preencha todos os campos obrigatórios.',
      formId: 'troubleshooting',
    };
  }

  try {
    const input: TroubleshootingInput = {
      babyAgeMonths,
      disruptions,
      currentRoutine,
    };
    const result = await generateTroubleshootingTips(input);
    return { result, formId: 'troubleshooting' };
  } catch (e: any) {
    return {
      error: e.message || 'Ocorreu um erro ao gerar as dicas.',
      formId: 'troubleshooting',
    };
  }
}

