import type { LectureDetail } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getLectureDetail = async (id: string) => {
  const res = await fetch(`/api/lecture/detail?id=${id}`, {
    method: 'GET',
  });
  const result = await res.json();
  console.log(result);
  return transformAxiosResServerRes<LectureDetail>(result);
};
