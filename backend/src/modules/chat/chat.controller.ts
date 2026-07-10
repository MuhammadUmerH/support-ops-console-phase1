import { Request, Response, NextFunction } from "express";
import { ChatService } from "./chat.service";
import { successResponse } from "../../shared/utils/apiResponse";

const service = new ChatService();

export class ChatController {
  async chat(req: Request, res: Response, next: NextFunction) {
    try {
      const { conversationId, message } = req.body;

      const response = await service.chat(conversationId, message);

      return res.json(
        successResponse("AI response generated successfully", response),
      );
    } catch (error) {
      next(error);
    }
  }
}
