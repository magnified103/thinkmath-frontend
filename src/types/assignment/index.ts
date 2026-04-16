import type { User } from '../user';
import type { Assignment, ProblemSetType } from '@/types';

export type AssignmentProblemSet = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  name: string;
  level: number;
  isPublic: boolean;
  image: string;
  owner: User;
  problemSetType: ProblemSetType;
  problemSetDto?: AssignmentProblemSet;
};

export type ProblemSetData = {
  assignmentProblemSetDto: AssignmentProblemSet;
  numberOfAttempts: number;
  highestScore: number;
  scorePercent: number;
  submitLimit: number;
};

export type AssignmentData = {
  assignment: Assignment;
  problemSets: ProblemSetData[];
};
