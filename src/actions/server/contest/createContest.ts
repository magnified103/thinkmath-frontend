import type { User } from '@/types';

import type { ContestType } from '@/types/dashboard/contest';
import { transformAxiosResServerRes } from '@/utils';

type Participant = {
  userId: string;
  score: number;
  role: 'PARTICIPANT' | 'ORGANIZER';
  active: boolean;
};

export type CreateContestRequest = {
  name: string;
  description: string;
  global: boolean;
  startedAt: string;
  endedAt: string;
  publicAt: string;
  ownerId: string;
  forRevised: boolean;
  classId: Nullable<string>;
  levels: number[];
  participants?: Participant[];
  thumbnail: string;
};

export type CreateContestParticipantRequest = {
  userId: string;
  contestId: string;
  score: number;
  role: 'PARTICIPANT' | 'ORGANIZER';
  active: boolean;
};

export type CreateContestParticipantResponse = {
  user: User;
  contest: ContestType;
  score: number;
  role: 'PARTICIPANT';
  active: boolean;
};

export async function createContest(data: CreateContestRequest) {
  const res = await fetch('/api/contests/createContest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contestCreate: {
        ...data,
      },
      participants: data.participants,
    }),
  });
  const result = await res.json();
  return transformAxiosResServerRes<ContestType>(result);
}

export async function createContestParticipant(
  data: CreateContestParticipantRequest,
) {
  const res = await fetch('/api/contests/createContestParticipant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<CreateContestParticipantResponse>(result);
}
