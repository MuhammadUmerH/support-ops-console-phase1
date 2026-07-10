import { Request, Response, NextFunction } from "express";
import { OrderService } from "./order.service";
import { successResponse } from "../../shared/utils/apiResponse";

const service = new OrderService();

export class OrderController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await service.createOrder(req.body);

      return res
        .status(201)
        .json(successResponse("Order created successfully", order));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const orders = await service.getAllOrders();

      return res.json(successResponse("Orders fetched successfully", orders));
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await service.getOrder(req.params.orderNumber as string);

      return res.json(successResponse("Order fetched successfully", order));
    } catch (error) {
      next(error);
    }
  }
}
