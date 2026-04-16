import { transformAxiosResServerRes } from '@/utils';

export const createEnrollment = async (
  userId: string,
  contestId: string,
  hasPaid: boolean,
  status: string,
) => {
  try {
    const res = await fetch(`/api/contest-enrollments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        contestId,
        hasPaid,
        status,
      }),
    });
    const data = await res.json();
    return transformAxiosResServerRes(data);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
