import { transformAxiosResServerRes } from '@/utils';

export async function getDeadlinebyClass(classId: string) {
  const res = await fetch(`/api/classes/${classId}/deadline`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();

  return transformAxiosResServerRes<string>(result);
}
