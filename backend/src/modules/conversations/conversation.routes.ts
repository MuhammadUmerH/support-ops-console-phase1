import { Router } from "express";
import { ConversationController } from "./conversation.controller";
import { validate } from "../../middleware/validate.middleware";
import { createConversationSchema } from "./conversation.schema";

const router = Router();
const controller = new ConversationController();

router.post(
  "/",
  validate(createConversationSchema),
  controller.create.bind(controller),
);

router.get("/", controller.getAll.bind(controller));

router.get("/:id", controller.getOne.bind(controller));

export default router;
