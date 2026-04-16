import type { ApiResponseDaily } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

type ParamDailyChallenge = {
  page: number;
  size: number;
};

export const dailyChallenge = async (
  dailyChallengeParam: ParamDailyChallenge,
) => {
  const params = new URLSearchParams(
    Object.fromEntries(
      Object.entries(dailyChallengeParam).map(([key, value]) => [
        key,
        String(value),
      ]),
    ),
  );

  const res = await fetch(`/api/dailyChallenge?${params.toString()}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<ApiResponseDaily>(result);
};
