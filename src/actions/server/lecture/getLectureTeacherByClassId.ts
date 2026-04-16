import type { PageResponse } from '@/types';
import type { ClassLectureDto } from '@/types/lecture/class-lecture';
import { transformAxiosResServerRes } from '@/utils';

export { getLectureDetail } from './getLectureDetail';

export const getLectureTeacherByClassId = async (classId: string, page: number) => {
  const res = await fetch(`/api/teachers/lectures/by-class/${classId}?page=${page}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<PageResponse<ClassLectureDto>>(data);
};
