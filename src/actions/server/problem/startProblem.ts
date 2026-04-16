import { transformAxiosResServerRes } from '@/utils';

export const startProblem = async (data: {
  problemSetId: string;
  assignmentId: string;
}) => {
  const res = await fetch('/api/problem/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<
    | {
      submissionId: string;
      Duration: number;
      status: string;
    }
    | { message: string; status: string }
  >(result);
};
