import { transformAxiosResServerRes } from '@/utils';

export async function deleteLecture(id: string) {
  try {
    const res = await fetch(`/api/lectures/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const result = await res.json();
    return transformAxiosResServerRes(result);
  } catch (error: any) {
    console.log(error);
    return { success: false, error: error.message };
  }
}
