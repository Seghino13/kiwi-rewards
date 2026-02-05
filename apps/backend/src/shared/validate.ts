import type { NextFunction, Request, Response } from "express";
import { ApiError } from "./errors";

type SchemaWithParse<T> = {
  parse: (input: unknown) => T;
};

function getFirstZodIssueMessage(err: unknown): string | undefined {
  const maybe = err as { issues?: Array<{ message?: string }> };
  return maybe.issues?.[0]?.message;
}

export function validateBody<T>(schema: SchemaWithParse<T>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body) as unknown;
      next();
    } catch (err) {
      const message = getFirstZodIssueMessage(err) ?? "Invalid request body";
      if ((err as { issues?: unknown })?.issues) {
        next(
          new ApiError({
            code: "validation_error",
            message,
            status: 400,
          }),
        );
        return;
      }
      next(err);
    }
  };
}
