import { Request, Response, NextFunction } from "express";
import { AIService } from "../../ai/services/ai.service";
import { successResponse } from "../../shared/utils/apiResponse";

const aiService = new AIService();

export class AIController {
  async chat(req: Request, res: Response, next: NextFunction) {
    try {
      const { message } = req.body;

      if (!message) {
        return res.status(400).json({
          success: false,
          message: "Message is required",
        });
      }

      const response = await aiService.processMessage(message);

      return res.json(
        successResponse("AI response generated successfully", response),
      );
    } catch (error) {
      next(error);
    }
  }
}
