import type { UserDto } from "@/types";

export type ProblemSetDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
  level: number;
  isPublic: boolean;
  owner: UserDto;
  problemSetType: ProblemSetTypeDto;
  image: string;
};

export type ProblemSetTypeDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
};
