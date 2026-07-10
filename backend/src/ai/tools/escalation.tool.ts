import { Tool } from "../types/tool";

export class EscalationTool implements Tool {
  name = "create_escalation";

  description = "Escalate the conversation to a human";

  async execute(_: unknown) {
    return {
      success: true,
      message: "Escalation workflow coming soon",
    };
  }
}
