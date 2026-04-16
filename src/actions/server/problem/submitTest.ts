import type { ScoreTest } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const submitTest = async (submissionId: string) => {
  const res = await fetch('/api/problem/submitTest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submissionId),
  });
  const result = await res.json();
  return transformAxiosResServerRes<ScoreTest>(result);
};
