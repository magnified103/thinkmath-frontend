import { transformAxiosResServerRes } from '@/utils';

export const updateModule = async (id: string, data: { name?: string; startedAt?: string | Date; endedAt?: string | Date; isHidden?: boolean }) => {
  const res = await fetch(`/api/modules/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};
