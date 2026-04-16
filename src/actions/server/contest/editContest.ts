import type { CreateContestRequest } from './createContest';
import type { ContestType } from '@/types/dashboard/contest';
import { transformAxiosResServerRes } from '@/utils';

export async function editContest(id: string, data: CreateContestRequest) {
  const res = await fetch(`/api/contests/editContest?id=${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<ContestType>(result);
}
