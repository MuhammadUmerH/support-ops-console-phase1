import { MessageRepository } from "./message.repository";
import { CreateMessageDto } from "./message.types";

export class MessageService {
  private repository = new MessageRepository();

  async createMessage(data: CreateMessageDto) {
    return this.repository.create(data);
  }

  async getConversationMessages(conversationId: string) {
    return this.repository.findByConversation(conversationId);
  }
}
