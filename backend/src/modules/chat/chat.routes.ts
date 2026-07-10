import { Router } from "express";
import { ChatController } from "./chat.controller";
import { validate } from "../../middleware/validate.middleware";
import { chatSchema } from "./chat.schema";

const router = Router();

const controller = new ChatController();

router.post("/", validate(chatSchema), controller.chat.bind(controller));

export default router;
