// Entry point
import app from "./app/app";
import { env } from "./config/env";
import { logger } from "./config/logger";

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Support Operations Console API",
  });
});

app.listen(env.PORT, () => {
  logger.info(`🚀 Server running at http://localhost:${env.PORT}`);
});
