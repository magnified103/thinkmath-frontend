import type { ProblemInfo } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const addProblem = async (data: ProblemInfo) => {
  try {
    const res = await fetch('/api/problems', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return transformAxiosResServerRes<ProblemInfo>(result);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const getProblemById = async (id: string) => {
  try {
    const res = await fetch(`/api/problems/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    const result = await res.json();
    return transformAxiosResServerRes<ProblemInfo>(result);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const updateProblem = async (
  problemsetId: string,
  data: ProblemInfo,
) => {
  try {
    const res = await fetch(`/api/problems/${problemsetId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return transformAxiosResServerRes<ProblemInfo>(result);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const deleteProblem = async (id: string) => {
  try {
    const res = await fetch(`/api/problems/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const result = await res.json();
    return transformAxiosResServerRes<ProblemInfo>(result);
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
