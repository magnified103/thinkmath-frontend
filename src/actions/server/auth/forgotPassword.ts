import { transformAxiosResServerRes } from '@/utils';

export async function forgotPassword(email: string) {
  const res = await fetch(`/api/auth/forgot-password`, {
    method: 'POST',
    // headers: { 'Content-Type': 'application/json' },
    body: email,
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<{
    accessToken: string;
    refreshToken: string;
    tokenType: 'Bearer';
  }>(result);
}

export type ResetPasswordPayload = {
  email: string;
  otp: string;
  newPassword: string;
};

export async function resetPassword(data: ResetPasswordPayload) {
  const res = await fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<{
    accessToken: string;
    refreshToken: string;
    tokenType: 'Bearer';
  }>(result);
}
