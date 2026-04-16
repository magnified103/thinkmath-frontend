import type { ProblemSetDto } from "@/types/problem";
import { transformAxiosResServerRes } from "@/utils";

export const getProblemById = async (id: string) => {
  const res = await fetch(`/api/problems/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();
  return transformAxiosResServerRes<ProblemSetDto>(result);
};
