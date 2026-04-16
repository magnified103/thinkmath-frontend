import { transformAxiosResServerRes } from '@/utils';

export async function getAssignmentsAndProblemSetsByContest(assignmentId: string) {
  const res = await fetch(`/api/assignments/${assignmentId}/by-contest`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
