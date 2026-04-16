import { transformAxiosResServerRes } from '@/utils';

export async function getModulesByClassAndStartTime(classId: string, startTime: string) {
  const res = await fetch(`/api/classes/${classId}/modules?startTime=${startTime}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();

  return transformAxiosResServerRes<string>(result);
}

export async function getModulesByClassByWeek(classId: string, week: number) {
  const res = await fetch(`/api/classes/${classId}/modules/week/${week}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();

  return transformAxiosResServerRes<string>(result);
}
