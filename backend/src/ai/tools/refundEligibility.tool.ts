import { prisma } from "../../config/database";
import { Tool } from "./tool.interface";

export class RefundEligibilityTool implements Tool {
  definition = {
    name: "refund_eligibility",

    description: "Determine refund eligibility.",

    parameters: {
      type: "object",
      properties: {
        orderNumber: {
          type: "string",
        },
      },
      required: ["orderNumber"],
    },
  };

  async execute(input: { orderNumber: string }) {
    const order = await prisma.order.findUnique({
      where: {
        orderNumber: input.orderNumber,
      },
      include: {
        refund: true,
      },
    });

    if (!order) {
      return {
        eligible: false,
        reason: "Order not found.",
      };
    }

    if (order.refund) {
      return {
        eligible: false,
        reason: "This order has already been refunded.",
      };
    }

    if (order.status !== "DELIVERED") {
      return {
        eligible: false,
        reason: `Refunds are only allowed for delivered orders. Current status: ${order.status}.`,
      };
    }

    return {
      eligible: true,
      reason: "This order is eligible for a refund.",
      orderNumber: order.orderNumber,
      amount: order.total,
    };
  }
}
