import { Request, Response, NextFunction } from "express";
import { prisma } from "../config/database";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
      };
    }
  }
}

export async function mockAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const reviewer = await prisma.user.findFirst({
      where: {
        role: "REVIEWER",
      },
    });

    if (!reviewer) {
      return res.status(500).json({
        success: false,
        message: "No reviewer found",
      });
    }

    req.user = {
      id: reviewer.id,
      role: reviewer.role,
    };

    console.log("Authenticated reviewer:", req.user);

    next();
  } catch (error) {
    next(error);
  }
}
