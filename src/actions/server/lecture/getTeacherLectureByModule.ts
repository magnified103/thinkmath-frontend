import type { PageResponse } from '@/types';
import type { ClassLecture } from '@/types/lecture/class-lecture';
import { transformAxiosResServerRes } from '@/utils';

export { getLectureDetail } from './getLectureDetail';

export const getLectureTeacherByModuleId = async (moduleId: string, page: number) => {
  const res = await fetch(`/api/teachers/lectures/by-module/${moduleId}?page=${page}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<PageResponse<ClassLecture>>(data);
};
