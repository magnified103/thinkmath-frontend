import type { QuestionDetailData } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const addQuestion = async (data: QuestionDetailData) => {
  try {
    const res = await fetch(`/api/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return transformAxiosResServerRes<QuestionDetailData>(result);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
