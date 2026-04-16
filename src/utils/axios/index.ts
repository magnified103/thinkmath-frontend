import type { AxiosError, AxiosResponse } from 'axios';
import type { ServerActionResponse } from '@/types';
import { HttpStatusCode, isAxiosError } from 'axios';
import { REFRESH_TOKEN_KEY, SEVER_ACTION_KIND, TOKEN_KEY } from '@/constants';
import { serverDeleteCookie, serverSetCookie } from '../auth';

export function transformAxiosResServerRes<Data = unknown>(
  response: AxiosResponse,
): ServerActionResponse<Data> {
  const safeData = response?.data ?? response ?? {};

  return {
    kind: SEVER_ACTION_KIND.OK,
    data: safeData,
    statusCode: response?.status ?? 200,
    message: safeData?.message ?? 'Success',
  };
}

export function transformAxiosErrResServerErrRes<Data = unknown>(
  error: AxiosError['response'] | Error | unknown,
): ServerActionResponse<Data> {
  if (isAxiosError(error)) {
    const statusCode
      = error.response?.status ?? HttpStatusCode.InternalServerError;

    return {
      kind: SEVER_ACTION_KIND.ERROR,
      data: null,
      statusCode: statusCode as HttpStatusCode,
      errorResponse: error.response?.data,
    };
  }

  return {
    kind: SEVER_ACTION_KIND.ERROR,
    data: null,
    statusCode: HttpStatusCode.InternalServerError,
  };
}

// Handle axios success response interceptor
export function handleAxiosResponse(response: AxiosResponse) {
  const isAuthenRequest = response.config.url?.includes('/user/token');

  // Store token to cookie to use in other requests later
  if (isAuthenRequest) {
    const { access_token, refresh_token } = response.data.data ?? {};

    serverSetCookie(REFRESH_TOKEN_KEY, refresh_token);
    serverSetCookie(TOKEN_KEY, access_token);
  }
}

//  Handle axios error response interceptor
export async function handleError(error: AxiosError) {
  /**
   * Force logout when call refreshToken has error
   */
  if (error.config?.url?.includes('refreshToken')) {
    // TODO: Remove stored token in cookies and redirect to login page
    serverDeleteCookie(TOKEN_KEY);
    serverDeleteCookie(REFRESH_TOKEN_KEY);
  }

  if (error.response?.status === HttpStatusCode.Unauthorized) {
    // TODO: Handle refresh token or Logout
    serverDeleteCookie(TOKEN_KEY);
  }

  if (error.response?.status === HttpStatusCode.Forbidden) {
    serverDeleteCookie(TOKEN_KEY);
    // TODO: Redirect to home
  }
}
