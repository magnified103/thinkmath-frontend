import { transformAxiosResServerRes } from '@/utils';

export const getLectureByCategory = async (categoryId: string) => {
  const res = await fetch(`/api/lectures/by-categories/${categoryId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(data);
};
