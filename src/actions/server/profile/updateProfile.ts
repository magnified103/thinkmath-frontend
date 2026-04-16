import type { User } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export type ProfileUpdateRequest = {
  email: string;
  profile: {
    fullName: string;
    phoneNumber: string;
    gender: string | null;
  };
};

export async function updateProfile(data: ProfileUpdateRequest) {
  const res = await fetch('/api/user/me', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<User>(result);
}
