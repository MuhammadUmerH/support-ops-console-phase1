import { EscalationService } from "../../modules/escalations/escalation.service";
import { Tool } from "./tool.interface";

export class EscalateTool implements Tool {
  definition = {
    name: "escalate",

    description: "Escalate the conversation to a human reviewer.",

    parameters: {
      type: "object",
      properties: {
        conversationId: {
          type: "string",
        },
      },
      required: ["conversationId"],
    },
  };

  private escalationService = new EscalationService();

  async execute(input: { conversationId: string }) {
    return this.escalationService.createEscalation({
      conversationId: input.conversationId,
      reason: "AI escalation",
    });
  }
}
