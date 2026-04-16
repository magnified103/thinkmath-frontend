import type { QuestionData, QuestionDetailData } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const updateQuestion = async (data: QuestionDetailData) => {
  try {
    const res = await fetch(`/api/questions/${data.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updateDto: data.createDto,
        questionChoices: data.questionChoices,
        questionMetadata: data.questionMetadata,
        solutionMetadata: data.solutionMetadata,
      }),
    });
    const result = await res.json();
    return transformAxiosResServerRes<QuestionData>(result);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
