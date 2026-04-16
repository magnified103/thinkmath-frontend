import { transformAxiosResServerRes } from '@/utils';

export const createModuleInClass = async (data: { classId: string; name: string; startedAt: string; endedAt?: string; isHidden: boolean }) => {
  const res = await fetch(`/api/modules`, {
    method: 'POST',
    body: JSON.stringify({
      classId: data.classId,
      name: data.name,
      startedAt: data.startedAt,
      endedAt: data.endedAt,
      isHidden: data.isHidden,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};
