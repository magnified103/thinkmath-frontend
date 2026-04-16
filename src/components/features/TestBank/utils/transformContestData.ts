import type { ContestType } from '@/types/dashboard/contest';

export const transformDataToForm = (contest: ContestType) => {
  const levels: string[] = contest.levels.map(String);

  return {
    ...contest,
    levels,
    startedAt: new Date(contest.startedAt),
    endedAt: new Date(contest.endedAt),
    publicAt: new Date(contest.publicAt),
  };
};
