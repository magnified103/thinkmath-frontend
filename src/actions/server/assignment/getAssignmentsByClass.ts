import type { PageResponse } from '@/types';
import type { AssignmentAndProblemSetsDto } from '@/types/assignment/dto';
import { transformAxiosResServerRes } from '@/utils';

export const getAssignmentsByClassId = async (classId: string) => {
  const res = await fetch(
    `/api/assignments/by-class?classId=${classId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<PageResponse<AssignmentAndProblemSetsDto>>(result);
};
