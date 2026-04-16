import type { LectureCreationDetail } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const addLecture = async (data: LectureCreationDetail) => {
  const res = await fetch('/api/lectures', {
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
