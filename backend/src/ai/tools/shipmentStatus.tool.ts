import { prisma } from "../../config/database";
import { Tool } from "./tool.interface";

export class ShipmentStatusTool implements Tool {
  definition = {
    name: "shipment_status",

    description: "Retrieve shipment status for an order.",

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
    });

    return {
      status: order?.status ?? "UNKNOWN",
    };
  }
}
