import type { UserDto } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export type CreateUserRequest = {
  username: string;
  password: string;
  email: string;
  role: string;
  profile: {
    fullName: string;
    gender: string;
    dob: string;
    description: string;
    school: string;
    favorites: string[];
    avatar: string;
    phoneNumber: string;
    grade: number;
  };
};

export async function createUser(data: CreateUserRequest) {
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result?.message || 'Failed to create user');
  }

  return transformAxiosResServerRes<UserDto>(result);
}
