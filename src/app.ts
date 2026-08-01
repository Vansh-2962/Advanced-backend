// This file is only responsible for creating and configuring express.
// No server listening
// No database
// No ports
// No routes
// No business logic

import express, { type Application, type Request, type Response } from "express";
import { requestId } from "@/middlewares/requestId.middleware.js";
import { requestContextMiddleware } from "@/middlewares/request-context.middleware.js";
import { requestLoggerMiddleware } from "@/middlewares/request-logger.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app: Application = express();

app.use(requestId);
app.use(requestContextMiddleware);
app.use(requestLoggerMiddleware);
app.use(express.json());
app.use(errorMiddleware);

export default app;
