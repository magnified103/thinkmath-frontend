import type { AssignmentData } from '@/types/assignment';
import { transformAxiosResServerRes } from '@/utils';

export const getExamInAssignment = async (data: { id: string }) => {
  const res = await fetch(`/api/problems/byAssignment?id=${data.id}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<AssignmentData>(result);
};
