import { Tool } from "../types/tool";
import { CustomerService } from "../../modules/customers/customer.service";

export class CustomerTool implements Tool {
  name = "find_customer";

  description = "Retrieve customer information";

  private service = new CustomerService();

  async execute(input: unknown) {
    const { customerId } = input as { customerId: string };

    return this.service.getCustomer(customerId);
  }
}
