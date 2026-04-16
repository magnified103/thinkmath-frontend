import { transformAxiosResServerRes } from '@/utils';

export async function searchLectureOwned(name: string, page?: number) {
  const res = await fetch(`/api/lectures/search?name=${name}${page ? `&page=${page}` : ''}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(result);
}
