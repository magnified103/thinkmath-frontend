import type { ProblemSetDto } from "@/types/problem";

export type AssignmentDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
  openAt: string;
  closeAt: string;
  publicTime: string;
  daily?: boolean;
  maxScore?: number;
  contestId?: string;
  classGroupId?: string;
  classId?: string;
  lectureId?: string;
  moduleId?: string;
  ownerId?: string;
};

export type AssignmentProblemSetDetailDto = {
  assignmentProblemSetDto: ProblemSetDto;
  numberOfAttempts: number;
  highestScore: number;
  scorePercent: number;
  allowViewDetail: boolean;
  allowViewScore: boolean;
  submitLimit: number;
};

export type AssignmentAndProblemSetsDto = {
  assignment: AssignmentDto;
  isOpen: boolean;
  problemSets: AssignmentProblemSetDetailDto[];
};
