import { Tool } from "../types/tool";
import { OrderService } from "../../modules/orders/order.service";

export class OrderTool implements Tool {
  name = "find_order";

  description = "Find an order using its order number";

  private service = new OrderService();

  async execute(input: unknown) {
    const { orderNumber } = input as { orderNumber: string };

    return this.service.getOrder(orderNumber);
  }
}
