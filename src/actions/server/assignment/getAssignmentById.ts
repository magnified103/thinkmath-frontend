import type { Assignment } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getAssignmentById = async (assignmentId: string) => {
  const res = await fetch(
    `/api/assignment/detail?assignmentId=${assignmentId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<Assignment>(result);
};
