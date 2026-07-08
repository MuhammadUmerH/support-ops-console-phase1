import { Request, Response } from "express";
import { successResponse } from "../../shared/utils/apiResponse";
import { prisma } from "../../config/database";

export const healthController = (req: Request, res: Response) => {
  res.json(
    successResponse("API is healthy", {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    }),
  );
};

const db = await prisma.$queryRaw`SELECT NOW()`;
