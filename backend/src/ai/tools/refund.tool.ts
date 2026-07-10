import { Tool } from "../types/tool";
import { EscalationService } from "../../modules/escalations/escalation.service";

export class RefundTool implements Tool {
  name = "request_refund";

  description = "Creates a refund escalation requiring human approval.";

  private escalationService = new EscalationService();

  async execute(input: { conversationId: string; reason?: string }) {
    const escalation = await this.escalationService.createEscalation({
      conversationId: input.conversationId,

      reason: input.reason ?? "Customer requested a refund",
    });

    return {
      success: true,

      escalation,

      message:
        "I've forwarded your refund request to a human reviewer. You'll receive an update shortly.",
    };
  }
}
