import { ConversationRepository } from "./conversation.repository";
import { AppError } from "../../shared/errors/AppError";
import { CreateConversationDto } from "./conversation.types";

export class ConversationService {
  private repository = new ConversationRepository();

  async createConversation(data: CreateConversationDto) {
    return this.repository.create(data);
  }

  async getConversation(id: string) {
    const conversation = await this.repository.findById(id);

    if (!conversation) {
      throw new AppError("Conversation not found", 404);
    }

    return conversation;
  }

  async getAll() {
    return this.repository.findAll();
  }
}
