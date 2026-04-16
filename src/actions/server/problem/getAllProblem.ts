import type { Problem } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getAllProblem = async (data: { id: string }) => {
  const res = await fetch(`/api/problems/types?id=${data.id}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<Problem>(result);
};
