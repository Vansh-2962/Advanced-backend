import type { LoggerOptions } from "pino";
import { env } from "@/config/env.js";

const isDevelopment = env.NODE_ENV !== "production";

export const loggerConfig: LoggerOptions = {
  level: isDevelopment ? "debug" : "info",
  ...(isDevelopment && {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
      },
    },
  }),
};
