import type { ResponseCookie } from 'next/dist/compiled/@edge-runtime/cookies';
import { NextResponse } from 'next/server';
import { REGISTRATION_TOKEN, TOKEN_KEY } from '@/constants';
import { axiosPublicInstance } from '@/services';

// test
function createCookieString(
  name: string,
  value: string,
  options?: Partial<ResponseCookie>,
): string {
  let cookieString = `${name}=${encodeURIComponent(value)}`;

  // Default options similar to serverSetCookie
  const effectiveOptions: Partial<ResponseCookie> = {
    httpOnly: true,
    path: '/',
    ...options,
  };

  if (effectiveOptions.maxAge !== undefined) {
    cookieString += `; Max-Age=${effectiveOptions.maxAge}`;
  }
  if (effectiveOptions.path) {
    cookieString += `; Path=${effectiveOptions.path}`;
  }
  if (effectiveOptions.expires) { // `expires` needs to be a Date object if used with ResponseCookie, convert to GMTString
    if (effectiveOptions.expires instanceof Date) {
      cookieString += `; Expires=${effectiveOptions.expires.toUTCString()}`;
    } else {
      // If it's a number, assume it's a timestamp (milliseconds since epoch)
      cookieString += `; Expires=${new Date(effectiveOptions.expires).toUTCString()}`;
    }
  }
  if (effectiveOptions.httpOnly) {
    cookieString += '; HttpOnly';
  }
  if (effectiveOptions.secure) {
    cookieString += '; Secure';
  }
  if (effectiveOptions.sameSite) {
    cookieString += `; SameSite=${effectiveOptions.sameSite}`;
  }

  return cookieString;
}

export async function POST(request: Request) {
  try {
    const requestBody = await request.json();

    const springBootResponse = await axiosPublicInstance.post(
      'auth/signin',
      requestBody,
    );

    const springBootData = springBootResponse.data;
    const responsePayload = springBootData?.data; // This is your AuthResponse

    const nextJsResponse = NextResponse.json(
      springBootData,
      { status: springBootResponse.status },
    );

    // 1. Relay the Set-Cookie header(s) from Spring Boot (for the refresh token)
    const springSetCookieHeaders = springBootResponse.headers['set-cookie'];
    if (springSetCookieHeaders) {
      if (Array.isArray(springSetCookieHeaders)) {
        springSetCookieHeaders.forEach((cookie) => {
          nextJsResponse.headers.append('Set-Cookie', cookie);
        });
      } else if (typeof springSetCookieHeaders === 'string') {
        nextJsResponse.headers.append('Set-Cookie', springSetCookieHeaders); // Use append to be safe with other potential Set-Cookie headers
      }
    }

    // 2. Handle REGISTRATION_TOKEN cookie (set by Next.js server)
    if (responsePayload?.registrationId) {
      const registrationCookieString = createCookieString(REGISTRATION_TOKEN, responsePayload.registrationId, {
        // Add any specific options for registration token, e.g., maxAge
        // secure: process.env.NODE_ENV === 'production', // Example: secure only in prod
      });
      nextJsResponse.headers.append('Set-Cookie', registrationCookieString);
    }

    // 3. Handle Access Token (TOKEN_KEY)
    // Based on your `setToken` -> `serverSetCookie`, this attempts to set an HttpOnly cookie.
    // CRITICAL: If your client-side JavaScript needs the access token string,
    // then setting it as an HttpOnly cookie here is NOT appropriate.
    // In that case, the client should get it from the JSON response body (responsePayload.accessToken).
    if (responsePayload?.accessToken) {
      // If you want to set the access token as an HttpOnly cookie:
      const accessTokenCookieString = createCookieString(TOKEN_KEY, responsePayload.accessToken, {
        // Add any specific options for access token, e.g., maxAge (should be shorter than refresh token)
        // secure: process.env.NODE_ENV === 'production', // Example: secure only in prod
      });
      nextJsResponse.headers.append('Set-Cookie', accessTokenCookieString);

      // If client-side JS needs the token, DO NOT rely on the HttpOnly cookie.
      // The token is already in `responsePayload.accessToken` in the JSON body.
      // The original `await setToken(...)` from your FE code was ambiguous;
      // this server-side setting makes it HttpOnly.
    }

    return nextJsResponse;
  } catch (error: any) {
    const status = error?.response?.status ?? 500;
    const errorResponseDataFromSpring = error?.response?.data;
    const errorPayload = errorResponseDataFromSpring?.data;

    const errorNextJsResponse = NextResponse.json(
      {
        success: errorResponseDataFromSpring?.success !== undefined ? errorResponseDataFromSpring.success : false,
        message: (errorResponseDataFromSpring?.message ?? error.message) ?? 'An unexpected error occurred',
        data: (errorPayload ?? errorResponseDataFromSpring) ?? null,
      },
      { status },
    );

    // Attempt to relay Set-Cookie from Spring Boot even in error cases
    const errorSpringSetCookieHeaders = error.response?.headers?.['set-cookie'];
    if (errorSpringSetCookieHeaders) {
      if (Array.isArray(errorSpringSetCookieHeaders)) {
        errorSpringSetCookieHeaders.forEach((cookie) => {
          errorNextJsResponse.headers.append('Set-Cookie', cookie);
        });
      } else if (typeof errorSpringSetCookieHeaders === 'string') {
        errorNextJsResponse.headers.append('Set-Cookie', errorSpringSetCookieHeaders);
      }
    }

    // Handle REGISTRATION_TOKEN cookie if present in the error response from Spring (e.g., 401)
    if (errorPayload?.registrationId && status === 401) {
      const registrationErrorCookieString = createCookieString(REGISTRATION_TOKEN, errorPayload.registrationId, {
        // secure: process.env.NODE_ENV === 'production',
      });
      errorNextJsResponse.headers.append('Set-Cookie', registrationErrorCookieString);
    }

    return errorNextJsResponse;
  }
}
