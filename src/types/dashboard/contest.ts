import type { User } from '../user';

export type ContestType = {
  id: string;
  name: string;
  description: string;
  startedAt: string;
  endedAt: string;
  publicAt: string;
  owner: User;
  levels: Array<number>;
  numberOfMembers: number;
  classroom?: Nullable<string>;
  thumbnail?: Nullable<string>;
  global?: boolean;
};
