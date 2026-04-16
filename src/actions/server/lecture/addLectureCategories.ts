import type { LectureCategory } from '@/types/lecture-category';
import { transformAxiosResServerRes } from '@/utils';

export const addLectureCategories = async (data: LectureCategory) => {
  const res = await fetch('/api/lectures/categories', {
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
