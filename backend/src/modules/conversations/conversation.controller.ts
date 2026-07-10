import { Request, Response, NextFunction } from "express";
import { ConversationService } from "./conversation.service";
import { successResponse } from "../../shared/utils/apiResponse";

const service = new ConversationService();

export class ConversationController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const conversation = await service.createConversation(req.body);

      return res
        .status(201)
        .json(
          successResponse("Conversation created successfully", conversation),
        );
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const conversations = await service.getAll();

      return res.json(
        successResponse("Conversations fetched successfully", conversations),
      );
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const conversation = await service.getConversation(
        req.params.id as string,
      );

      return res.json(
        successResponse("Conversation fetched successfully", conversation),
      );
    } catch (error) {
      next(error);
    }
  }
}
