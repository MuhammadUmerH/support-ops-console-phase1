import { CustomerRepository } from "./customer.repository";
import { AppError } from "../../shared/errors/AppError";
import { CreateCustomerDto } from "./customer.types";

export class CustomerService {
  private repository = new CustomerRepository();

  async createCustomer(data: CreateCustomerDto) {
    const existing = await this.repository.findByEmail(data.email);

    if (existing) {
      throw new AppError("Customer already exists", 400);
    }

    return this.repository.create(data);
  }

  async getCustomers() {
    return this.repository.findAll();
  }

  async getCustomer(id: string) {
    const customer = await this.repository.findById(id);

    if (!customer) {
      throw new AppError("Customer not found", 404);
    }

    return customer;
  }
}
