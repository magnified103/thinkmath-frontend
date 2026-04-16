import { transformAxiosResServerRes } from '@/utils';

export const searchLectureCategories = async (name: string) => {
  const res = await fetch(`/api/teachers/lecture-categories/search?name=${name}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
