import type { ProblemSetData } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getProblemSetByMe = async (page: number) => {
  const res = await fetch(`/api/user/me/problem-sets?page=${page}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  return transformAxiosResServerRes<ProblemSetData>(data);
};
