import { transformAxiosResServerRes } from "@/utils";

export const forceCompleteAssignment = async (submissionId: string) => {
  const res = await fetch(`/api/teachers/force-complete/${submissionId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<void>(data);
};
