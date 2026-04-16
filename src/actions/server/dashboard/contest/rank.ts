import { transformAxiosResServerRes } from '@/utils';

export async function getRankByContest(contestId: string, page: number) {
  const res = await fetch(`/api/contests/${contestId}/rank?page=${page}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();

  return transformAxiosResServerRes<string>(result);
}
