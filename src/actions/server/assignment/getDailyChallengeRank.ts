import { transformAxiosResServerRes } from '@/utils';

export const getDailyChallengeRank = async (page: number) => {
  const res = await fetch(
    `/api/dailyChallenge/rank?page=${page}&size=10`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
};
