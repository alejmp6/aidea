export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export type RootRouteParams = {
  Home: undefined;
  Advisor: undefined;
  PromptRefiner: { initialPrompt?: string; toolId?: string } | undefined;
  ToolDetail: { toolId: string };
};
