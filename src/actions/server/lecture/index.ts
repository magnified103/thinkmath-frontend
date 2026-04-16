import type { PageResponse } from '@/types';
import type { ClassLectureDto } from '@/types/lecture/class-lecture';
import { transformAxiosResServerRes } from '@/utils';

export { getLectureDetail } from './getLectureDetail';

export const getLectureByClassId = async (classId: string, week: number) => {
  const res = await fetch(`/api/lectures/by-class/${classId}/week/4`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<PageResponse<ClassLectureDto>>(data);
};
