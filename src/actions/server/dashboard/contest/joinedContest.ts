import { transformAxiosResServerRes } from '@/utils';

export async function getJoinedContestList() {
  const res = await fetch('/api/user/participated', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
