import type { User } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const refreshToken = async () => {
  const res = await fetch(`/api/auth/refresh-token`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<User>(result);
};
