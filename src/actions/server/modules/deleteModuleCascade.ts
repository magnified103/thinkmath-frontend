import { transformAxiosResServerRes } from '@/utils';

export const deleteModuleCascade = async (moduleId: string) => {
  const res = await fetch(`/api/modules/${moduleId}/cascade`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};
