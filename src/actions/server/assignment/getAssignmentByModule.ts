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

export const getAssignmentsByModule = async (moduleId: string, page: number) => {
  const res = await fetch(
    `/api/assignments/by-module?moduleId=${moduleId}&page=${page}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<AssignmentsByContestRes>(result);
};
