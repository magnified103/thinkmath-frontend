import type { ContestType } from '@/types/dashboard/contest';
import { transformAxiosResServerRes } from '@/utils';

export async function deleteContest(id: string) {
  try {
    const res = await fetch(`/api/contests/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const result = await res.json();
    return transformAxiosResServerRes<ContestType>(result);
  } catch (error: any) {
    console.log(error);
    return { success: false, error: error.message };
  }
}
