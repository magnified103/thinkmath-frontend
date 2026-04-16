import { transformAxiosResServerRes } from '@/utils';

export const getOwnedLecturesByCategory = async (categoryId: string, page: number) => {
  const res = await fetch(`/api/teachers/lectures/${categoryId}?page=${page}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(data);
};
