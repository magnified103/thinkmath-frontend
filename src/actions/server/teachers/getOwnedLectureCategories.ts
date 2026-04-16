import { transformAxiosResServerRes } from '@/utils';

export const getOwnedLectureCategories = async () => {
  const res = await fetch('/api/teachers/lecture-categories', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
