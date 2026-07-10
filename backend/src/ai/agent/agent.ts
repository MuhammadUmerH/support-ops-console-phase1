import { detectIntent } from "./intentDetector";
import { generateResponse } from "./responseGenerator";
import { toolRegistry } from "./toolRegistry";

export class SupportAgent {
  async process(conversationId: string, message: string) {
    // Detect the user's intent
    const intent = detectIntent(message);

    if (!intent.tool) {
      return {
        reply: "I'm sorry, I couldn't understand your request.",
      };
    }

    // Get the appropriate tool
    const tool = toolRegistry[intent.tool as keyof typeof toolRegistry];

    if (!tool) {
      return {
        reply: "The requested tool is not available.",
      };
    }

    // Execute the selected tool
    const result = await tool.execute({
      conversationId,
      ...intent.params,
    });

    // Return the AI response
    return {
      tool: intent.tool,
      result,
      reply: generateResponse(result),
    };
  }
}
