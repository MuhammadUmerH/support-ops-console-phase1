import { SupportAgent } from "../../ai/agent/agent";
import { MessageService } from "../messages/message.service";

export class ChatService {
  private agent = new SupportAgent();
  private messageService = new MessageService();

  async chat(conversationId: string, message: string) {
    // Save customer's message
    await this.messageService.createMessage({
      conversationId,
      sender: "CUSTOMER",
      content: message,
    });

    // Process with AI
    const aiResponse = await this.agent.process(conversationId, message);

    // Save AI response
    await this.messageService.createMessage({
      conversationId,
      sender: "AI",
      content: aiResponse.reply,
    });

    return aiResponse;
  }
}
