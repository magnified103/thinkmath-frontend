import type { LectureDetail } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const updateLecture = async (lectureId: string, data: LectureDetail) => {
  const res = await fetch(`/api/lectures/${lectureId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      lectureUpdateDto: {
        name: data.name,
        description: data.description,
        content: data.content,
        level: data.level,
        isPublic: data.public,
        ...(data.moduleId ? { moduleId: data.moduleId } : {}),
      },
      lectureMetadataDtos: data.metadata,
      lectureCategoryIds: data.categories,
    }),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<any>(result);
};
