import type { PageResponse, UpdatePasswordDto, UserDto } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getUsers = async () => {
  const res = await fetch(`/api/users`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<PageResponse<UserDto>>(result);
};

export const updatePassword = async (data: UpdatePasswordDto) => {
  const res = await fetch(`/api/users/password`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
};
