import "dotenv/config";
import { z } from "zod";

const schema = z.object({
  PORT: z.coerce.number().default(7000),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string().min(32),
  NODE_ENV: z.string().default("development"),
});

export const env = schema.parse(process.env);
