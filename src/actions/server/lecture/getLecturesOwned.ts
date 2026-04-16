import { transformAxiosResServerRes } from '@/utils';

export async function getLectureOwned(page?: number) {
  const res = await fetch(`/api/lectures/owned${page ? `?page=${page}` : ''}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(result);
}
