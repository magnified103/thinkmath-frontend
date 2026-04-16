import { transformAxiosResServerRes } from '@/utils';

export const getAttemptIPHistory = async (submissionId: string, page: number) => {
  const res = await fetch(
    `/api/attempt-ip-history?submissionId=${submissionId}&page=${page}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
};
