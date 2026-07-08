import { NextRequest, NextResponse } from "next/server";
import { ZodError, type ZodSchema } from "zod";

/**
 * The single request pipeline every API route flows through:
 * parse -> validate -> (optional auth handled by caller) -> handler.
 * Errors are shaped consistently so the client can rely on one format.
 */

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ data }, { status: 200, ...init });
}

export function created<T>(data: T) {
  return NextResponse.json({ data }, { status: 201 });
}

export function fail(status: number, message: string, fieldErrors?: Record<string, string[]>) {
  return NextResponse.json({ error: { message, fieldErrors } }, { status });
}

type Handler<TBody> = (context: {
  request: NextRequest;
  body: TBody;
}) => Promise<NextResponse>;

/**
 * Wrap a mutating route: validates the JSON body against a Zod schema
 * and normalizes error responses.
 */
export function withValidation<TBody>(
  schema: ZodSchema<TBody>,
  handler: Handler<TBody>,
) {
  return async (request: NextRequest): Promise<NextResponse> => {
    try {
      const json = await request.json().catch(() => {
        throw new HttpError(400, "Request body must be valid JSON");
      });
      const body = schema.parse(json);
      return await handler({ request, body });
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}

/** Wrap a read route: only normalizes errors. */
export function withErrors(
  handler: (request: NextRequest) => Promise<NextResponse>,
) {
  return async (request: NextRequest): Promise<NextResponse> => {
    try {
      return await handler(request);
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}

function toErrorResponse(error: unknown): NextResponse {
  if (error instanceof ZodError) {
    return fail(422, "Validation failed", error.flatten().fieldErrors as Record<string, string[]>);
  }
  if (error instanceof HttpError) {
    return fail(error.status, error.message);
  }
  console.error("[api] unhandled error", error);
  return fail(500, "Internal server error");
}
