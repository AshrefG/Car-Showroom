import axios from "axios";

/**
 * Client-side HTTP client. All browser requests to our API routes
 * flow through this instance so interceptors, headers and error
 * shaping live in exactly one place.
 */
export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 15_000,
  headers: { "Content-Type": "application/json" },
});

export interface ApiError {
  message: string;
  fieldErrors?: Record<string, string[]>;
}

export function extractApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error) && error.response?.data?.error) {
    return error.response.data.error as ApiError;
  }
  return { message: "Something went wrong. Please try again." };
}
