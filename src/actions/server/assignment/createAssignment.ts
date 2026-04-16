import type { Assignment } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export type ProblemSetInAssignment = {
  problemSetId: string;
  scorePercent: number;
  duration: number;
  allowViewDetail: boolean;
  mixedOrder: boolean;
  allowViewScore: boolean;
  submitLimit: number;
};

export type CreateAssignmentRequest = {
  name: string;
  openAt: string;
  closeAt: string;
  publicTime: string;
  problemSetsInAssignment: ProblemSetInAssignment[];
  submitLimit: number;
  contestId: Nullable<string>;
  classGroupId: Nullable<string>;
  classId: Nullable<string>;
  lectureId: Nullable<string>;
  moduleId: Nullable<string>;
  ownerId: string;
  daily: boolean;
  maxScore: number;
};

export async function createAssignment(data: CreateAssignmentRequest) {
  const res = await fetch('/api/assignment/createAssignment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<Assignment>(result);
}
