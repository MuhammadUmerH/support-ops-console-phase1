import { Request, Response, NextFunction } from "express";
import { EscalationService } from "./escalation.service";
import { successResponse } from "../../shared/utils/apiResponse";
import { prisma } from "../../config/database";

const service = new EscalationService();

export class EscalationController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const escalation = await service.createEscalation(req.body);

      return res
        .status(201)
        .json(successResponse("Escalation created successfully", escalation));
    } catch (error) {
      next(error);
    }
  }

  async getPending(req: Request, res: Response, next: NextFunction) {
    try {
      const escalations = await service.getPendingEscalations();

      return res.json(
        successResponse(
          "Pending escalations fetched successfully",
          escalations,
        ),
      );
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const escalations = await service.getEscalations();

      return res.json(
        successResponse("Escalations fetched successfully", escalations),
      );
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const escalation = await service.getEscalation(req.params.id as string);

      return res.json(
        successResponse("Escalation fetched successfully", escalation),
      );
    } catch (error) {
      next(error);
    }
  }

  async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const reviewer = await prisma.user.findFirst({
        where: {
          role: "REVIEWER",
        },
      });

      if (!reviewer) {
        throw new Error("Reviewer not found");
      }

      const escalation = await service.approveEscalation(
        req.params.id as string,
        reviewer.id,
      );

      return res.json(
        successResponse("Escalation approved successfully", escalation),
      );
    } catch (error) {
      next(error);
    }
  }

  async reject(req: Request, res: Response, next: NextFunction) {
    try {
      const reviewer = await prisma.user.findFirst({
        where: {
          role: "REVIEWER",
        },
      });

      if (!reviewer) {
        throw new Error("Reviewer not found");
      }

      const escalation = await service.rejectEscalation(
        req.params.id as string,
        reviewer.id,
      );

      return res.json(
        successResponse("Escalation rejected successfully", escalation),
      );
    } catch (error) {
      next(error);
    }
  }
}
