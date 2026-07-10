import { Router } from "express";
import { OrderController } from "./order.controller";
import { validate } from "../../middleware/validate.middleware";
import { createOrderSchema } from "./order.schema";

const router = Router();

const controller = new OrderController();

router.post(
  "/",
  validate(createOrderSchema),
  controller.create.bind(controller),
);

router.get("/", controller.getAll.bind(controller));

router.get("/:orderNumber", controller.getOne.bind(controller));

export default router;
