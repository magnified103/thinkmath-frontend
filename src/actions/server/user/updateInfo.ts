import type { User, UserUpdateRequest } from '@/types';

import { transformAxiosResServerRes } from '@/utils';

export async function updateUserInfo(data: UserUpdateRequest) {
  const res = await fetch('/api/user', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result?.message || 'Failed to update user info');
  }

  return transformAxiosResServerRes<User>(result);
}
