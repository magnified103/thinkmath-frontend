import type { LectureInClassCreationDetail } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const addLectureInClass = async (data: LectureInClassCreationDetail) => {
  console.log('Adding lecture in class with data:', data);
  const res = await fetch('/api/lectures/in-class', {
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
