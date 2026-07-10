export interface ToolDefinition {
  name: string;

  description: string;

  parameters: Record<string, unknown>;
}

export interface Tool {
  definition: ToolDefinition;

  execute(input: any): Promise<any>;
}
