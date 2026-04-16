import { transformAxiosResServerRes } from '@/utils';

export const getPermissionProblem = async (
  assignmentId: string,
  problemSetId: string,
) => {
  const res = await fetch(
    `/api/problems/permission?assignmentId=${assignmentId}&problemSetId=${problemSetId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<{
    allowToViewDetail: boolean;
    status: string;
  }>(result);
};
