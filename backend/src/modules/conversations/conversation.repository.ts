import { prisma } from "../../config/database";
import { CreateConversationDto } from "./conversation.types";

export class ConversationRepository {
  async create(data: CreateConversationDto) {
    return prisma.conversation.create({
      data,
      include: {
        customer: true,
        order: true,
      },
    });
  }

  async findAll() {
    return prisma.conversation.findMany({
      include: {
        customer: true,
        order: true,
        messages: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.conversation.findUnique({
      where: {
        id,
      },
      include: {
        customer: true,
        order: true,
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
        escalation: true,
      },
    });
  }
}
