import type { ContestDto } from "@/types/contest";
import { transformAxiosResServerRes } from "@/utils";

export async function getContestById(contestId: string) {
  const res = await fetch(`/api/contests/${contestId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<ContestDto>(result);
}

export async function searchContestByName(name: string) {
  const res = await fetch(`/api/contests/search?name=${name}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Error searching contests: ${res.statusText}`);
  }

  const result = await res.json();
  return transformAxiosResServerRes<ContestDto[]>(result);
}
