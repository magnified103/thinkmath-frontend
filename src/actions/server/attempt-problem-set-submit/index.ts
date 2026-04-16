import { transformAxiosResServerRes } from '@/utils';

export const logSwitchTab = async (submissionId: string) => {
  const res = await fetch(
    `/api/attempt-problem-set-submits/swtich-tab/${submissionId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<string>(result);
};

export const getSubmissionDetail = async (submissionId: string) => {
  const res = await fetch(
    `/api/attempt-problem-set-submits/${submissionId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};

export const getQuestionResults = async (submissionId: string) => {
  const res = await fetch(
    `/api/attempt-problem-set-submits/getQuestionResults/${submissionId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};

export const getDoneQuestions = async (submissionId: string) => {
  const res = await fetch(
    `/api/attempt-problem-set-submits/getDoneQuestions/${submissionId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<any>(result);
};
