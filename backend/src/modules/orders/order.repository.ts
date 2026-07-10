import { prisma } from "../../config/database";
import { CreateOrderDto } from "./order.types";

export class OrderRepository {
  async create(data: CreateOrderDto) {
    return prisma.order.create({
      data,
    });
  }

  async findAll() {
    return prisma.order.findMany({
      include: {
        customer: true,
      },
    });
  }

  async findByOrderNumber(orderNumber: string) {
    return prisma.order.findUnique({
      where: {
        orderNumber,
      },
      include: {
        customer: true,
        refund: true, // <-- add this
      },
    });
  }
}
