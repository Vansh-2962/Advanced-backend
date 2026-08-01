import type { NextFunction, Response, Request } from "express";

import { getLogger } from "@/config/infrastructure/context/request-context.js";

export function requestLoggerMiddleware(req: Request, res: Response, next: NextFunction): void {
  // skip the noisy endpoints
  if (req.path === "/health") {
    return next();
  }

  const start = process.hrtime.bigint();
  const logger = getLogger();

  let logged = false;

  const logRequest = () => {
    if (logged) return;

    logged = true;
    const end = process.hrtime.bigint();
    const durationNs = end - start;
    const durationMs = Number(durationNs) / 1_000_000;

    const logPayload = {
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Number(durationMs.toFixed(2)),
      ip: req.ip,
      userAgent: req.get("User-Agent"),
    };

    if (res.statusCode >= 500) {
      logger.error(logPayload, "Request failed");
    } else if (res.statusCode >= 400) {
      logger.warn(logPayload, "Client error");
    } else {
      logger.info(logPayload, "Request completed");
    }

    res.on("finish", logRequest);

    // this is for aborted requests
    res.on("close", () => {
      if (!res.writableEnded) {
        logger.warn(
          {
            method: req.method,
            path: req.originalUrl,
          },
          "Client disconnected before response completed",
        );
      }
      logRequest();
    });
  };

  next();
}
