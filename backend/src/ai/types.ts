export interface ToolCall {
  tool: string;
  input: unknown;
}

export interface AIResponse {
  reply: string;
  toolCalls?: ToolCall[];
  escalated?: boolean;
}
