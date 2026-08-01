import app from "@/app.js";
import { env } from "@/config/env.js";
import { logger } from "@/config/infrastructure/logger/index.js";

const PORT = env.PORT;

const server = app.listen(PORT, () => {
  logger.info(
    {
      port: PORT,
      environment: env.NODE_ENV,
      pid: process.pid,
      node: process.version,
    },
    "Server started",
  );
});

function shutdown(signal: string) {
  logger.info(
    {
      signal,
    },
    "Shutdown signal received, graceful shutdown started",
  );

  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGNINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

