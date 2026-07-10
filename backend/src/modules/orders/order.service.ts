import { OrderRepository } from "./order.repository";
import { CreateOrderDto } from "./order.types";
import { AppError } from "../../shared/errors/AppError";

export class OrderService {
  private repository = new OrderRepository();

  async createOrder(data: CreateOrderDto) {
    const existing = await this.repository.findByOrderNumber(data.orderNumber);

    if (existing) {
      throw new AppError("Order number already exists", 400);
    }

    return this.repository.create(data);
  }

  async getAllOrders() {
    return this.repository.findAll();
  }

  async getOrder(orderNumber: string) {
    const order = await this.repository.findByOrderNumber(orderNumber);

    if (!order) {
      throw new AppError("Order not found", 404);
    }

    return {
      ...order,

      alreadyRefunded: !!order.refund,
    };
  }
}
