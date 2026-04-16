import { transformAxiosResServerRes } from '@/utils';

export async function getModulesByClass(classId: string, page?: number) {
  const res = await fetch(`/api/modules/by-class?classId=${classId}${page ? `&page=${page}` : ''}&isHidden=false`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(result);
}
