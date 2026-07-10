import { Request, Response } from "express";
import { successResponse } from "../../shared/utils/apiResponse";
import { prisma } from "../../config/database";

export const healthController = async (req: Request, res: Response) => {
  try {
    const db = await prisma.$queryRaw`SELECT NOW()`;

    res.json(
      successResponse("API is healthy", {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        database: "Connected",
        dbTime: db,
      }),
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error,
    });
  }
};
