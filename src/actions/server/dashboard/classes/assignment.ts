import { transformAxiosResServerRes } from '@/utils';

export async function getAssignment(classId: string) {
  const res = await fetch(`/api/classes/${classId}/assignments`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
