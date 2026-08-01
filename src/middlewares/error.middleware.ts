import { getLogger } from "@/config/infrastructure/context/request-context.js";
import { AppError } from "@/errors/app-error.js";
import type { ErrorRequestHandler } from "express";
import { env } from "@/config/env.js";

export const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  const logger = getLogger();

  if (error instanceof AppError) {
    logger.warn(
      {
        errorCode: error.errorCode,
        statusCode: error.statusCode,
        stack: error.stack,
      },
      error.message,
    );
    return res.status(error.statusCode).json({
      success: false,
      error: {
        code: error.errorCode,
        message: error.message,
      },
    });
  }

  // in case of unhandled error
  logger.error(
    {
      err: error,
    },
    "Unhandled application error",
  );

  // use the stack trace in development environment but not in production because it leaks sensitive information

  const response = {
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong",
    },
  };

  if (env.NODE_ENV === "development") {
    return res.status(500).json({
      ...response,
      stack: error instanceof Error ? error.stack : undefined,
    });
  }

  return res.status(500).json(response);
};
