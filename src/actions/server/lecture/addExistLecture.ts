import type { ExistLectureCreationDetail } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const addExistLecture = async (moduleId: string, data: ExistLectureCreationDetail[]) => {
  // /lectures/modules/createOrUpdate/{moduleId}
  const res = await fetch(`/api/lectures/modules/createOrUpdate/${moduleId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(result);
};
