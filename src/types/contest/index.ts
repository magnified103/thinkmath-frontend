import type { UserDto } from '../user';

export type ContestDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
  description?: string;
  global?: boolean;
  startedAt?: string;
  publicAt?: string;
  endedAt?: string;
  numberOfMembers?: number;
  levels?: number[];
  owner: UserDto;
  // classroom?: Classroom;
  forRevised?: boolean;
  thumbnail?: string;
};
