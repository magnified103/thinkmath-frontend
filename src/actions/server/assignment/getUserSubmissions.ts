import { transformAxiosResServerRes } from '@/utils';

export const getUserSubmissions = async (assignmentId: string, problemSetId: string, userId: string, page: number) => {
  const res = await fetch(
    `/api/attempt-problem-set-submits/user-submissions?assignmentId=${assignmentId}&problemSetId=${problemSetId}&userId=${userId}&page=${page}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
};
