import { Router } from "express";
import { MessageController } from "./message.controller";
import { validate } from "../../middleware/validate.middleware";
import { createMessageSchema } from "./message.schema";

const router = Router();

const controller = new MessageController();

router.post(
  "/",
  validate(createMessageSchema),
  controller.create.bind(controller),
);

router.get(
  "/:conversationId",
  controller.getConversationMessages.bind(controller),
);

export default router;
