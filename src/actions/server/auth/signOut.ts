import { transformAxiosResServerRes } from '@/utils';

export async function signOut() {
  const res = await fetch('/api/auth/signout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();

  return transformAxiosResServerRes(result);
}
