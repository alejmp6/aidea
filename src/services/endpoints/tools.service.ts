import { INITIAL_AI_TOOLS } from '@/constants';
import { apiRequest } from '@/services/api/client';
import type { AITool, AdvisorAnswer, TaskCategoryId } from '@/types';

export interface GetToolsParams {
  category?: TaskCategoryId;
  query?: string;
}

export async function getTools(params: GetToolsParams = {}): Promise<AITool[]> {
  const searchParams = new URLSearchParams();
  if (params.category) {
    searchParams.set('category', params.category);
  }
  if (params.query?.trim()) {
    searchParams.set('q', params.query.trim());
  }

  const queryString = searchParams.toString();
  const path = queryString ? `/tools?${queryString}` : '/tools';

  try {
    const response = await apiRequest<AITool[]>(path);
    return response.data;
  } catch {
    return filterLocalTools(params);
  }
}

export async function getToolById(toolId: string): Promise<AITool | undefined> {
  try {
    const response = await apiRequest<AITool>(`/tools/${encodeURIComponent(toolId)}`);
    return response.data;
  } catch {
    return INITIAL_AI_TOOLS.find((tool) => tool.id === toolId);
  }
}

export async function recommendTools(answer: AdvisorAnswer): Promise<AITool[]> {
  try {
    const response = await apiRequest<AITool[]>('/advisor/recommendations', {
      method: 'POST',
      body: JSON.stringify(answer),
    });
    return response.data;
  } catch {
    return INITIAL_AI_TOOLS.filter((tool) => {
      const matchesCategory = tool.categories.includes(answer.taskCategory);
      const matchesBudget =
        answer.budgetPreference !== 'free-only' ||
        tool.pricing === 'free' ||
        tool.pricing === 'freemium';
      const matchesLanguage = !answer.needsSpanishSupport || tool.supportsSpanish;
      return matchesCategory && matchesBudget && matchesLanguage;
    });
  }
}

function filterLocalTools({ category, query }: GetToolsParams): AITool[] {
  const normalizedQuery = query?.trim().toLowerCase();

  return INITIAL_AI_TOOLS.filter((tool) => {
    const matchesCategory = !category || tool.categories.includes(category);
    const matchesQuery =
      !normalizedQuery ||
      tool.name.toLowerCase().includes(normalizedQuery) ||
      tool.tagline.toLowerCase().includes(normalizedQuery) ||
      tool.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}
