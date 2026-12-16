export type TaskCategoryId =
  'writing' | 'image' | 'audio-voice' | 'video' | 'study-research' | 'productivity';

export type PricingTier = 'free' | 'freemium' | 'paid';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface ToolMediaPreview {
  logoUrl: string;
  demoVideoUrl?: string;
  audioGuideText?: string;
}

export interface AITool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  categories: TaskCategoryId[];
  pricing: PricingTier;
  difficulty: DifficultyLevel;
  verifiedUrl: string;
  supportsSpanish: boolean;
  requiresRegistration: boolean;
  strengths: string[];
  media: ToolMediaPreview;
}

export interface AdvisorAnswer {
  taskCategory: TaskCategoryId;
  budgetPreference: 'free-only' | 'any';
  experienceLevel: DifficultyLevel;
  needsSpanishSupport: boolean;
}
