import { transformAxiosResServerRes } from '@/utils';

export async function signUp(data: {
  email: string;
  password: string;
  confirmPassword: string;
}) {
  const res = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }
  return transformAxiosResServerRes<string>(result);
}
