import type { Assignment, Pageable, Sort } from '@/types';
import type { AssignmentProblemSet } from '@/types/assignment';
import { transformAxiosResServerRes } from '@/utils';

export type AssignmentDetail = {
  assignment: Assignment;
  problemSets: AssignmentProblemSet[];
};

export type AssignmentsByContestRes = {
  content: AssignmentDetail[];
  pageable: Pageable;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: Sort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
};

export const getAssignmentsByClassAndWeek = async (classId: string, week: number) => {
  const res = await fetch(
    `/api/assignments/by-class/${classId}/week/${week}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    },
  );
  if (!res.ok) {
    throw new Error(`Error fetching assignments: ${res.statusText}`);
  }
  const result = await res.json();
  return transformAxiosResServerRes<AssignmentsByContestRes>(result);
};
