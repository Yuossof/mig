import { ZodError } from "zod";

export interface ApiErrorShape {
  error: string;
  details?: Record<string, string[]>;
}

export function apiSuccess<T>(data: T, status = 200) {
  return Response.json(data, { status });
}

export function apiError(message: string, status = 400) {
  return Response.json({ error: message } satisfies ApiErrorShape, { status });
}

export function apiValidationError(zodError: ZodError) {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of zodError.issues) {
    const path = issue.path.join(".");
    if (!fieldErrors[path]) fieldErrors[path] = [];
    fieldErrors[path].push(issue.message);
  }
  return Response.json(
    { error: "Validation failed", details: fieldErrors } satisfies ApiErrorShape,
    { status: 400 }
  );
}

export function apiNotFound(resource: string) {
  return Response.json({ error: `${resource} not found` } satisfies ApiErrorShape, { status: 404 });
}

export function apiUnauthorized() {
  return Response.json({ error: "Unauthorized" } satisfies ApiErrorShape, { status: 401 });
}

export function apiForbidden() {
  return Response.json({ error: "Forbidden" } satisfies ApiErrorShape, { status: 403 });
}

export function apiInternal(message = "Internal server error") {
  return Response.json({ error: message } satisfies ApiErrorShape, { status: 500 });
}
