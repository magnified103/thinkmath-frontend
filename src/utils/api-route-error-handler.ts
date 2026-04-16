import type { AxiosError } from 'axios';
import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';

type ErrorResponseData = {
  message?: string;
  success?: boolean;
  [key: string]: unknown;
};

/**
 * Handles errors in Next.js API routes and properly forwards the HTTP status code.
 * This is critical for session invalidation detection on the client side.
 *
 * @param error - The error caught in the API route
 * @returns NextResponse with proper status code and error message
 */
export function handleApiRouteError(error: unknown): NextResponse {
  if (isAxiosError(error)) {
    const axiosError = error as AxiosError<ErrorResponseData>;
    const status = axiosError.response?.status || 500;
    const responseData = axiosError.response?.data;

    // Preserve the original error message from the backend
    const message = responseData?.message || axiosError.message || 'An error occurred';

    return NextResponse.json(
      {
        success: false,
        message,
        error: message,
      },
      { status },
    );
  }

  // Handle non-axios errors
  const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';

  return NextResponse.json(
    {
      success: false,
      message: errorMessage,
      error: errorMessage,
    },
    { status: 500 },
  );
}
