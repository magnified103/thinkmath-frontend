import { transformAxiosResServerRes } from '@/utils';

export const getLectureCategories = async () => {
  const res = await fetch('/api/lectures/categories', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
