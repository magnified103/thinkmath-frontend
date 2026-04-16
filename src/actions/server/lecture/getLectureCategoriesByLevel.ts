import { transformAxiosResServerRes } from '@/utils';

export const getLectureCategoriesByLevel = async (level: string) => {
  const res = await fetch(`/api/lectures/categories/level/${level}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
