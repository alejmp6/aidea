import type { TaskCategoryId } from './tool';

export type PromptInputSource = 'text' | 'voice';

export interface PromptIssue {
  code: 'missing-context' | 'ambiguous-goal' | 'no-output-format' | 'too-short';
  label: string;
  suggestion: string;
}

export interface PromptDraft {
  rawText: string;
  source: PromptInputSource;
  targetCategory?: TaskCategoryId;
  targetToolId?: string;
}

export interface PromptAnalysis {
  originalPrompt: string;
  refinedPrompt: string;
  qualityScore: number; // Scale 0-100
  issues: PromptIssue[];
  appliedImprovements: string[];
}
