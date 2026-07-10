import { openai } from "../../config/openai";
import { SYSTEM_PROMPT } from "../prompts/system.prompt";
import { getOpenAITools, getTool } from "../tools/toolRegistry";

export class AIService {
  async processMessage(message: string) {
    // Step 1 — Ask GPT what to do
    const response = await openai.responses.create({
      model: "openrouter/free",

      input: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: message,
        },
      ],

      tools: getOpenAITools(),
    });

    // Step 2 — Did GPT request a tool?
    const toolCall = response.output.find(
      (item) => item.type === "function_call",
    );

    if (!toolCall) {
      return {
        reply: response.output_text,
      };
    }

    // Step 3 — Find our backend tool
    const tool = getTool(toolCall.name);

    if (!tool) {
      throw new Error(`Unknown tool: ${toolCall.name}`);
    }

    console.log("Tool selected:", toolCall.name);
    console.log("Arguments:", toolCall.arguments);

    // Step 4 — Execute it
    const result = await tool.execute(JSON.parse(toolCall.arguments));

    console.log("Tool result:", result);

    // Step 5 — Give result back to GPT
    const finalResponse = await openai.responses.create({
      model: "openrouter/free",

      previous_response_id: response.id,

      input: [
        {
          type: "function_call_output",
          call_id: toolCall.call_id,
          output: JSON.stringify(result),
        },
      ],
    });

    return {
      reply: finalResponse.output_text,
    };
  }
}
