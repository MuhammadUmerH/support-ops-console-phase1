import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import { errorHandler } from "../middleware/error.middleware";
import healthRoutes from "../modules/health/health.routes";

const app = express();

app.use("/health", healthRoutes);

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(compression());

app.use(errorHandler);

export default app;
