import { transformAxiosResServerRes } from "@/utils";

export const resubmitAssignment = async (submissionId: string) => {
  const res = await fetch(`/api/teachers/resubmit/${submissionId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
