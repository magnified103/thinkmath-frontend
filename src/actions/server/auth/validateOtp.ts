import { transformAxiosResServerRes } from '@/utils';

export async function validateCodeOtp(code: string) {
  const res = await fetch(`/api/auth/verify?code=${code}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
