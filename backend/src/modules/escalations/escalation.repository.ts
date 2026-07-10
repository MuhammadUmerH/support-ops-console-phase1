import { prisma } from "../../config/database";
import { CreateEscalationDto } from "./escalation.types";

export class EscalationRepository {
  async findByConversation(conversationId: string) {
    return prisma.escalation.findUnique({
      where: {
        conversationId,
      },
    });
  }
  async create(data: CreateEscalationDto) {
    return prisma.escalation.create({
      data,
      include: {
        conversation: true,
      },
    });
  }

  async findByConversationId(conversationId: string) {
    return prisma.escalation.findUnique({
      where: {
        conversationId,
      },
    });
  }

  async findAllPending() {
    return prisma.escalation.findMany({
      where: {
        status: "PENDING",
      },
      include: {
        conversation: {
          include: {
            customer: true,
            order: true,
          },
        },
        reviews: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  }

  async findAll() {
    return prisma.escalation.findMany({
      include: {
        conversation: {
          include: {
            customer: true,
            order: true,
          },
        },
        reviews: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string) {
    return prisma.escalation.findUnique({
      where: {
        id,
      },
      include: {
        conversation: {
          include: {
            customer: true,
            order: true,
            messages: true,
          },
        },
        reviews: {
          include: {
            reviewer: true,
          },
        },
      },
    });
  }

  async updateStatus(id: string, status: "APPROVED" | "REJECTED") {
    return prisma.escalation.update({
      where: { id },
      data: { status },
    });
  }

  /**
   * Approve Escalation
   * Production-safe implementation
   */
  async approveWithTransaction(escalationId: string, reviewerId: string) {
    return prisma.$transaction(async (tx) => {
      /**
       * Atomic update
       * Only succeeds if status is still PENDING
       */
      const result = await tx.escalation.updateMany({
        where: {
          id: escalationId,
          status: "PENDING",
        },
        data: {
          status: "APPROVED",
        },
      });

      /**
       * Nothing updated
       */
      if (result.count === 0) {
        const exists = await tx.escalation.findUnique({
          where: {
            id: escalationId,
          },
        });

        if (!exists) {
          throw new Error("Escalation not found");
        }

        throw new Error("Already processed");
      }

      /**
       * Create Review
       */
      await tx.review.create({
        data: {
          escalationId,
          reviewerId,
          decision: "APPROVED",
          comment: "Approved by reviewer",
        },
      });

      const escalation = await tx.escalation.findUnique({
        where: {
          id: escalationId,
        },
        include: {
          conversation: {
            include: {
              order: true,
            },
          },
        },
      });

      if (
        escalation?.reason.toLowerCase().includes("refund") &&
        escalation.conversation.order
      ) {
        const existingRefund = await tx.refund.findUnique({
          where: {
            orderId: escalation.conversation.order.id,
          },
        });

        if (existingRefund) {
          throw new Error("Order already refunded");
        }
        await tx.refund.create({
          data: {
            orderId: escalation.conversation.order.id,
            amount: escalation.conversation.order.total,
          },
        });

        await tx.order.update({
          where: {
            id: escalation.conversation.order.id,
          },
          data: {
            status: "REFUNDED",
          },
        });

        await tx.auditLog.create({
          data: {
            action: "REFUND_EXECUTED",
            entity: "Refund",
            entityId: escalation.conversation.order.id,
            metadata: {
              orderId: escalation.conversation.order.id,
              amount: escalation.conversation.order.total,
              reviewerId,
              refundedAt: new Date().toISOString(),
            },
          },
        });
      }

      /**
       * Audit Log
       */
      await tx.auditLog.create({
        data: {
          action: "ESCALATION_APPROVED",
          entity: "Escalation",
          entityId: escalationId,
          metadata: {
            reviewerId,
            approvedAt: new Date().toISOString(),
          },
        },
      });

      /**
       * Return updated entity
       */
      return tx.escalation.findUnique({
        where: {
          id: escalationId,
        },
        include: {
          conversation: {
            include: {
              customer: true,
              order: true,
            },
          },
          reviews: {
            include: {
              reviewer: true,
            },
          },
        },
      });
    });
  }

  /**
   * Reject Escalation
   * Production-safe implementation
   */
  async rejectWithTransaction(escalationId: string, reviewerId: string) {
    return prisma.$transaction(async (tx) => {
      const result = await tx.escalation.updateMany({
        where: {
          id: escalationId,
          status: "PENDING",
        },
        data: {
          status: "REJECTED",
        },
      });

      if (result.count === 0) {
        const exists = await tx.escalation.findUnique({
          where: {
            id: escalationId,
          },
        });

        if (!exists) {
          throw new Error("Escalation not found");
        }

        throw new Error("Already processed");
      }

      await tx.review.create({
        data: {
          escalationId,
          reviewerId,
          decision: "REJECTED",
          comment: "Rejected by reviewer",
        },
      });

      await tx.auditLog.create({
        data: {
          action: "ESCALATION_REJECTED",
          entity: "Escalation",
          entityId: escalationId,
          metadata: {
            reviewerId,
            rejectedAt: new Date().toISOString(),
          },
        },
      });

      return tx.escalation.findUnique({
        where: {
          id: escalationId,
        },
        include: {
          conversation: {
            include: {
              customer: true,
              order: true,
            },
          },
          reviews: {
            include: {
              reviewer: true,
            },
          },
        },
      });
    });
  }
}
