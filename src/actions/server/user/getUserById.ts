import type { User } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getUserById = async (id: string) => {
  const res = await fetch(`/api/users/${id}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<User>(result);
};
