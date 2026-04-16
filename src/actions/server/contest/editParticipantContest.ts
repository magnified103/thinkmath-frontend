import type { ContestType } from '@/types/dashboard/contest';
import { transformAxiosResServerRes } from '@/utils';

export type UpdateParticipantContestRequest = {
  contestUpdate: {
    name: string;
    description: string;
    global: boolean;
    startedAt: string;
    endedAt: string;
    publicAt: string;
    ownerId: string;
    classId: Nullable<string>;
    levels: number[];
  };
  participants?: Participant[];
};
type Participant = {
  userId: string;
  role: 'PARTICIPANT' | 'ORGANIZER';
  score: number;
  active: boolean;
};

export async function editParticipantContest(
  id: string,
  data: UpdateParticipantContestRequest,
) {
  const res = await fetch(`/api/contests/editParticipantContest?id=${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<ContestType>(result);
}
