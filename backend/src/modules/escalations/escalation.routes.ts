import { Router } from "express";
import { EscalationController } from "./escalation.controller";
import { validate } from "../../middleware/validate.middleware";
import { createEscalationSchema } from "./escalation.schema";

const router = Router();
const controller = new EscalationController();

router.post(
  "/",
  validate(createEscalationSchema),
  controller.create.bind(controller),
);

router.get("/pending", controller.getPending.bind(controller));

router.get("/", controller.getAll.bind(controller));

/* NEW */
router.get("/:id", controller.getOne.bind(controller));

router.post("/:id/approve", controller.approve.bind(controller));

router.post("/:id/reject", controller.reject.bind(controller));

export default router;
