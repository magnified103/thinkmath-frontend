import type { UpdateEnrollmentBody } from '@/types/dashboard';
import { transformAxiosResServerRes } from '@/utils';

export async function getParticipants(contestId: string, page: number) {
  const res = await fetch(`/api/contests/${contestId}/participants?page=${page}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}

export async function getOrganizers(contestId: string, page: number) {
  const res = await fetch(`/api/contests/${contestId}/organizers?page=${page}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}

export async function getContestEnrollments(contestId: string, status: string, page: number) {
  const res = await fetch(`/api/contest-enrollments/status/${contestId}/${status}?page=${page}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}

export async function updateContestEnrollmentStatus(body: UpdateEnrollmentBody) {
  const res = await fetch(`/api/contest-enrollments/updateStatus`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
}
