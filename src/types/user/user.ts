import type { SignUpResponse } from './login';
import type { ROLE } from '@/constants';
import type { GENDER } from '@/types';

export type User = SignUpResponse;

export type RoleType = ValueOf<typeof ROLE>;
export type GenderType = ValueOf<typeof GENDER>;

export type UserUpdateRequest = {
  username?: string;
  email?: string;
  profile: {
    dob?: string;
    fullName?: string;
    school?: string;
    description?: string;
    favorites?: string[];
    avatar?: string;
    phoneNumber?: string;
    grade?: number;
  };
  role?: RoleType;
};
