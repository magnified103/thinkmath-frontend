import { transformAxiosResServerRes } from '@/utils';

export async function getJoinRevised(level: string) {
  const res = await fetch(`/api/user/me/revised?level=${level}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  console.log(result.data);
  return transformAxiosResServerRes<string>(result.data);
}
