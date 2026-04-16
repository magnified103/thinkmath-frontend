'use server';

import type { ResponseCookie } from 'next/dist/compiled/@edge-runtime/cookies';

import { cookies } from 'next/headers';
import { REGISTRATION_TOKEN, TOKEN_KEY } from '@/constants';
import { axiosPrivateInstance } from '@/services';

/**
 * Server set cookie always contain option httpOnly = true to ensure cookie cannot be stolen from client by using scripting
 */
export async function serverSetCookie(
  key: string,
  value: string,
  options?: Partial<ResponseCookie>,
) {
  const cookieStore = await cookies();
  cookieStore.set(key, value, {
    ...options,
    httpOnly: true,
  });
}

/**
 * Server delete cookie
 */
export async function serverDeleteCookie(key: string) {
  const cookieStore = await cookies();
  cookieStore.delete(key);
}

/**
 * Get token from browser cookie
 */
export async function getToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_KEY);

  return token?.value;
}

/**
 * Get registration token from browser cookie
 */
export async function getRegistrationToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get(REGISTRATION_TOKEN);

  return token?.value;
}

/**
 * Set token from browser cookie
 */
export async function setToken(
  token: string,
  options?: Partial<ResponseCookie>,
) {
  return serverSetCookie(TOKEN_KEY, token, options);
}

/**
 * Check the user is authenticated
 */
export async function checkIsAuthenticated() {
  try {
    const res = await axiosPrivateInstance.get('users/me');
    return {
      isAuthenticated: res.status === 200,
      personalInfo: res.data,
    };
  } catch {
    return {
      isAuthenticated: false,
      personalInfo: null,
    };
  }
}
