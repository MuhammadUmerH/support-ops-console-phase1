import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import { errorHandler } from "../middleware/error.middleware";
import healthRoutes from "../modules/health/health.routes";
import orderRoutes from "../modules/orders/order.routes";
import customerRoutes from "../modules/customers/customer.routes";
import conversationRoutes from "../modules/conversations/conversation.routes";
import messageRoutes from "../modules/messages/message.routes";
import toolRoutes from "../routes/tool.routes";
import chatRoutes from "../modules/chat/chat.routes";
import escalationRoutes from "../modules/escalations/escalation.routes";
import aiRoutes from "../modules/ai/ai.routes";

const app = express();

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(compression());

app.use("/api/ai", aiRoutes);

app.use("/api/escalations", escalationRoutes);

app.use("/api/chat", chatRoutes);

app.use("/api/messages", messageRoutes);

app.use("/api/conversations", conversationRoutes);

app.use("/api/customers", customerRoutes);

app.use("/api/orders", orderRoutes);

app.use("/health", healthRoutes);

app.use("/api/tools", toolRoutes);

app.use(errorHandler);

export default app;
