/**
 * Shared domain types visible to both client and server.
 * Server-only types stay next to their services; Prisma types are
 * imported directly where repositories are consumed.
 */

/** The single API response envelope produced by src/server/http.ts. */
export interface ApiSuccess<T> {
  data: T;
}

export interface ApiFailure {
  error: {
    message: string;
    fieldErrors?: Record<string, string[]>;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

/** Lead lifecycle, mirrored from prisma LeadStatus. */
export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "SCHEDULED"
  | "COMPLETED"
  | "CANCELLED";

export interface AuthenticatedUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
}
