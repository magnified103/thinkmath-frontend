import { transformAxiosResServerRes } from '@/utils';

export async function getRankByClass(classId: string) {
  const res = await fetch(`/api/classes/${classId}/rank`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();

  return transformAxiosResServerRes<string>(result);
}
