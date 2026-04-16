import { transformAxiosResServerRes } from '@/utils';

export async function getRevisedContestList(level: string) {
  const res = await fetch(`/api/contests/revised?level=${level}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result.data);
}
