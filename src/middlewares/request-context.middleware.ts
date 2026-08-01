import type { NextFunction, Request, Response } from "express";

import { logger } from "@/config/infrastructure/logger/index.js";
import { runWithRequestContext } from "@/config/infrastructure/context/request-context.js";

export function requestContextMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const requestLogger = logger.child({
    requestId: req.requestId,
  });

  // the main context object
  const context = {
    requestId: req.requestId,
    logger: requestLogger,
  };

  runWithRequestContext(context, () => next());
}
