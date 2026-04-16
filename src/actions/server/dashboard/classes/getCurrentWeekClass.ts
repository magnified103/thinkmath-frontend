import { transformAxiosResServerRes } from '@/utils';

export async function getCurrentWeekClass(classId: string) {
  const res = await fetch(`/api/classes/${classId}/currentWeek`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  console.log(result);
  return transformAxiosResServerRes<string>(result);
}
