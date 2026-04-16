import { transformAxiosResServerRes } from '@/utils';

export const getLectureCategoryById = async (id: string) => {
  const res = await fetch(`/api/lectures/categories/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
