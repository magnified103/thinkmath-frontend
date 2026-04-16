import type { User } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getPersonalInfo = async () => {
  const res = await fetch(`/api/user/me`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<User>(result);
};
