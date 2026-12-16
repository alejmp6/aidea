import type { DifficultyLevel, PricingTier, TaskCategoryId } from '@/types/domain/tool';

export interface TaskCategoryOption {
  id: TaskCategoryId;
  label: string;
  description: string;
  exampleNeed: string;
}

export const TASK_CATEGORIES: readonly TaskCategoryOption[] = [
  {
    id: 'writing',
    label: 'Redacción y textos',
    description: 'Resumir documentos, redactar correos o mejorar borradores.',
    exampleNeed: 'Redactar un correo claro o resumir un artículo largo',
  },
  {
    id: 'image',
    label: 'Imágenes y diseño',
    description: 'Generar ilustraciones, ideas visuales o recursos gráficos.',
    exampleNeed: 'Crear una ilustración o adaptar un estilo visual',
  },
  {
    id: 'audio-voice',
    label: 'Audio y voz',
    description: 'Transcribir notas, generar locuciones o trabajar con voz.',
    exampleNeed: 'Pasar audio a texto o generar una locución sencilla',
  },
  {
    id: 'video',
    label: 'Vídeo y guiones',
    description: 'Planificar ideas, guiones breves o clips asistidos por IA.',
    exampleNeed: 'Preparar un guion o generar escenas cortas',
  },
  {
    id: 'study-research',
    label: 'Estudio y consulta',
    description: 'Comprender conceptos complejos, esquemas y búsquedas guiadas.',
    exampleNeed: 'Explicar un tema paso a paso con ejemplos sencillos',
  },
  {
    id: 'productivity',
    label: 'Organización y productividad',
    description: 'Planificar tareas, estructurar ideas o preparar listas.',
    exampleNeed: 'Organizar un plan semanal o desglosar una tarea',
  },
] as const;

export const PRICING_LABELS: Record<PricingTier, string> = {
  free: 'Gratuita',
  freemium: 'Freemium',
  paid: 'De pago',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  beginner: 'Inicial',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
};

export const PROMPT_LIMITS = {
  minLength: 10,
  maxLength: 2000,
  recommendedMinLength: 35,
} as const;
