import { prisma } from "../../config/database";

export class RefundRepository {
  async create(orderId: string, amount: number) {
    return prisma.refund.create({
      data: {
        orderId,
        amount,
      },
    });
  }

  async findByOrderId(orderId: string) {
    return prisma.refund.findUnique({
      where: {
        orderId,
      },
    });
  }
}
