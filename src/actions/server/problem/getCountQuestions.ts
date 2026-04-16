import { transformAxiosResServerRes } from '@/utils';

export const getCountQuestions = async (data: { problemSetId: string }) => {
  const res = await fetch(
    `/api/problem/countQuestion?problemSetId=${data.problemSetId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<number>(result);
};
