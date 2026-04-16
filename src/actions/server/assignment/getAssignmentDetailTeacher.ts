import type { Assignment } from '@/types';
import type { AssignmentProblemSet } from '@/types/assignment';
import { transformAxiosResServerRes } from '@/utils';

export type AssignmentDetailTeacherRes = {
  assignment: Assignment;
  problemSets: AssignmentProblemDetail[];
};

export type AssignmentProblemDetail = {
  problemSetDto: AssignmentProblemSet;
  scorePercent: number;
  duration: number;
  allowViewDetail: boolean;
  allowViewScore: boolean;
  mixedOrder: boolean;
  submitLimit: number;
};

export const getAssignmentDetailTeacher = async (assignmentId: string) => {
  const res = await fetch(
    `/api/assignment/detailProblemSet?assignmentId=${assignmentId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<AssignmentDetailTeacherRes>(result);
};
