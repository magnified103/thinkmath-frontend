import { transformAxiosResServerRes } from '@/utils';

export const getTeacherDailyChallenges = async () => {
  const res = await fetch('/api/teachers/daily', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
