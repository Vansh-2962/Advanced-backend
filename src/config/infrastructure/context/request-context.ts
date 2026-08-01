import { AsyncLocalStorage } from "node:async_hooks";
import type { Logger } from "pino";

export interface RequestContext {
  requestId: string;
  logger: Logger;
}

// Async local storage is just like a private locker, where every incoming request gets its own locker, and later every layer like controller, service, repository gets access to the locker.

const asyncLocalStorage = new AsyncLocalStorage<RequestContext>();

export function runWithRequestContext(context: RequestContext, callback: () => void): void {
  asyncLocalStorage.run(context, callback);
}

export function getRequestContext(): RequestContext {
  const context = asyncLocalStorage.getStore();
  if (!context) {
    throw new Error(
      "No request context found. Ensure requestContextMiddleware is registered before your routes.",
    );
  }

  return context;
}

export function getLogger(): Logger {
  return getRequestContext().logger;
}

export function getRequestId(): string  {
  return getRequestContext().requestId;
}
