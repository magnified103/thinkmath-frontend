import { transformAxiosResServerRes } from '@/utils';

export async function getContestList() {
  const res = await fetch('/api/contests', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}

export async function getPublicContestList() {
  const res = await fetch('/api/contests/public', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
