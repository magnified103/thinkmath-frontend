import type { QuestionData } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getHistory = async (data: {
  assignmentId: string;
  problemSetId: string;
  timeRange: 'YESTERDAY' | 'TODAY' | 'LAST_7_DAYS' | 'MONTH' | 'ALL_TIME';
}) => {
  const res = await fetch(
    `/api/problem/submit/history?assignmentId=${data.assignmentId}&problemSetId=${data.problemSetId}&timeRange=${data.timeRange}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<QuestionData>(result);
};
