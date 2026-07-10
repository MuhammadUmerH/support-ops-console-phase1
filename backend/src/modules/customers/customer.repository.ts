import { prisma } from "../../config/database";
import { CreateCustomerDto } from "./customer.types";

export class CustomerRepository {
  async create(data: CreateCustomerDto) {
    return prisma.customer.create({
      data,
    });
  }

  async findAll() {
    return prisma.customer.findMany({
      include: {
        orders: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.customer.findUnique({
      where: {
        id,
      },
      include: {
        orders: true,
      },
    });
  }

  async findByEmail(email: string) {
    return prisma.customer.findUnique({
      where: {
        email,
      },
    });
  }
}
