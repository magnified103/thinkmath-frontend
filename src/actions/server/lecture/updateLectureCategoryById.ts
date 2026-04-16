import type { LectureCategory } from '@/types/lecture-category';
import { transformAxiosResServerRes } from '@/utils';

export const updateLectureCategoryById = async (data: LectureCategory) => {
  const res = await fetch(`/api/lectures/categories/${data.id}`, {
    method: 'PATCH',
    body: JSON.stringify({
      name: data.name,
      description: data.description,
      levels: data.levels,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};
