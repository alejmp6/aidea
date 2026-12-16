import type { TaskCategoryId } from '@/types/domain/tool';

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export type RootStackParamList = {
  Home: undefined;
  ToolsList: { categoryId?: TaskCategoryId } | undefined;
  About: undefined;
};
