import { transformAxiosResServerRes } from '@/utils';

export async function getAssignmentByContestSimple(contestId: string) {
  const res = await fetch(`/api/contests/${contestId}/assignments/by-contest-simple`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
