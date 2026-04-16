import { transformAxiosResServerRes } from '@/utils';

export async function getLecturesByModule(classId: string, moduleId: string) {
  const res = await fetch(`/api/classes/${classId}/lectures?moduleId=${moduleId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();

  return transformAxiosResServerRes<string>(result);
}

export async function getLecturesByClassAndWeek(classId: string, week: number) {
  const res = await fetch(`/api/lectures/by-class/${classId}/week/${week}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}

export async function getLectureInfo(lectureId: string) {
  const res = await fetch(`/api/lectures/${lectureId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
