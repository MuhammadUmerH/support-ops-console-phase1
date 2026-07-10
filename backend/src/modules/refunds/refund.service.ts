import { RefundRepository } from "./refund.repository";
import { prisma } from "../../config/database";
import { AppError } from "../../shared/errors/AppError";

export class RefundService {
  private repository = new RefundRepository();

  async executeRefund(orderId: string) {
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
    });

    if (!order) {
      throw new AppError("Order not found", 404);
    }

    const existingRefund = await this.repository.findByOrderId(orderId);

    if (existingRefund) {
      throw new AppError("Order already refunded", 409);
    }

    const refund = await this.repository.create(orderId, order.total);

    return refund;
  }
}
