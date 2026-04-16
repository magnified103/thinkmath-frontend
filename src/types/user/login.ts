import type { Profile } from '../problem';
import type { RoleType } from './user';

export type SignUpResponse = {
  id: string;
  username: string;
  email: string;
  firstLogin: boolean;
  lastLogin: string | null;
  loginCount: number;
  profile: Profile;
  createdatutc: string;
  updatedatutc: string;
  role: RoleType;
  enabled: boolean;
};
