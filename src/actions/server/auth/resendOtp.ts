import { transformAxiosResServerRes } from '@/utils';

export async function resendCodeOtp(email: string) {
  const res = await fetch(`/api/auth/resendOtp?email=${email}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
