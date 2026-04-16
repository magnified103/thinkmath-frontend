import type { ClassDto, ClassRole } from ".";
import type { UserDto } from "../user";

export type ClassMemberDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  classroom: ClassDto;
  member: UserDto;
  score: number;
  role: ClassRole;
  active: boolean;
};

export type ClassMemberCreateDto = {
  classId: string;
  userId: string;
  role: ClassRole;
};
