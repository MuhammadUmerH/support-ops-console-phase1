import { prisma } from "../../config/database";
import { CreateMessageDto } from "./message.types";

export class MessageRepository {
  async create(data: CreateMessageDto) {
    return prisma.message.create({
      data,
      include: {
        conversation: true,
      },
    });
  }

  async findByConversation(conversationId: string) {
    return prisma.message.findMany({
      where: {
        conversationId,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  }
}
