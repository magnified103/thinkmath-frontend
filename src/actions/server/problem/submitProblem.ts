import { transformAxiosResServerRes } from '@/utils';

export const submitProblem = async (data: {
  questionId: string;
  submissionId: string;
  answer: string;
}) => {
  try {
    const res = await fetch('/api/problem/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      // If backend sends error response with status like 400, 500
      throw new Error(result?.message || 'Failed to submit answer');
    }

    return transformAxiosResServerRes<any>(result);
  } catch (error: any) {
    // Optional: log error here
    console.error('submitProblem error:', error.message || error);
    throw error; // rethrow so calling function can handle it
  }
};
