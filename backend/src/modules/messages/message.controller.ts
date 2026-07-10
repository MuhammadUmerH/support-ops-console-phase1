import { Request, Response, NextFunction } from "express";
import { MessageService } from "./message.service";
import { successResponse } from "../../shared/utils/apiResponse";

const service = new MessageService();

export class MessageController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const message = await service.createMessage(req.body);

      return res
        .status(201)
        .json(successResponse("Message created successfully", message));
    } catch (error) {
      next(error);
    }
  }

  async getConversationMessages(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const messages = await service.getConversationMessages(
        req.params.conversationId as string,
      );

      return res.json(
        successResponse("Messages fetched successfully", messages),
      );
    } catch (error) {
      next(error);
    }
  }
}
