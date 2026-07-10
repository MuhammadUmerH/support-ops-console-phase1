import { prisma } from "../../config/database";
import { Tool } from "./tool.interface";

export class GetOrderTool implements Tool {
  definition = {
    name: "get_order",

    description: "Retrieve an order using its order number.",

    parameters: {
      type: "object",
      properties: {
        orderNumber: {
          type: "string",
          description: "Customer order number",
        },
      },
      required: ["orderNumber"],
    },
  };

  async execute(input: { orderNumber: string }) {
    return prisma.order.findUnique({
      where: {
        orderNumber: input.orderNumber,
      },
      include: {
        customer: true,
      },
    });
  }
}
