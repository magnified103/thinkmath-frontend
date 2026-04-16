import { transformAxiosResServerRes } from '@/utils';

export const getDoneQuestion = async (submissionId: string) => {
  const res = await fetch(
    `/api/problems/getDoneQuestion?submissionId=${submissionId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<{
    Status: string;
    doneQuestionsList: number[];
  }>(result);
};
