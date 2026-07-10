import { Request, Response, NextFunction } from "express";
import { CustomerService } from "./customer.service";
import { successResponse } from "../../shared/utils/apiResponse";

const service = new CustomerService();

export class CustomerController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const customer = await service.createCustomer(req.body);

      return res
        .status(201)
        .json(successResponse("Customer created successfully", customer));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const customers = await service.getCustomers();

      return res.json(
        successResponse("Customers fetched successfully", customers),
      );
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const customer = await service.getCustomer(req.params.id as string);

      return res.json(
        successResponse("Customer fetched successfully", customer),
      );
    } catch (error) {
      next(error);
    }
  }
}
