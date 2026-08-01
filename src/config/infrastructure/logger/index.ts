import { loggerConfig } from "@/config/logger.js";
import pino from "pino";

export const logger = pino(loggerConfig);
