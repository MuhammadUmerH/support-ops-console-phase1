import { Router } from "express";
import { CustomerController } from "./customer.controller";
import { validate } from "../../middleware/validate.middleware";
import { createCustomerSchema } from "./customer.schema";

const router = Router();
const controller = new CustomerController();

router.post(
  "/",
  validate(createCustomerSchema),
  controller.create.bind(controller),
);

router.get("/", controller.getAll.bind(controller));

router.get("/:id", controller.getOne.bind(controller));

export default router;
