import { prisma } from "../../config/database";
import { Tool } from "./tool.interface";

export class GetCustomerTool implements Tool {
  definition = {
    name: "get_customer",

    description: "Retrieve customer information.",

    parameters: {
      type: "object",
      properties: {
        customerId: {
          type: "string",
        },
      },
      required: ["customerId"],
    },
  };

  async execute(input: { customerId: string }) {
    return prisma.customer.findUnique({
      where: {
        id: input.customerId,
      },
    });
  }
}
