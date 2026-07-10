import { Router } from "express";
import { AIController } from "./ai.controller";

const router = Router();

const controller = new AIController();

router.post("/chat", controller.chat.bind(controller));

export default router;
