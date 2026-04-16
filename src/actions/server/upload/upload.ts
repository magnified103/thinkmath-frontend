import { transformAxiosResServerRes } from '@/utils';

type Upload = {
  folderName: string;
  file: File;
  problemsId?: string;
  contestId?: string;
};

export async function upload(data: Upload) {
  const formData = new FormData();
  formData.append('file', data.file);
  const res = await fetch(`/api/upload?folderName=${data.folderName}`, {
    method: 'POST',
    body: formData,
  });

  const result = await res.json();
  return transformAxiosResServerRes<{
    data: string;
    message: string;
    success: boolean;
  }>(result);
}

export async function uploadQuestion(data: Upload) {
  const formData = new FormData();
  formData.append('file', data.file);
  const res = await fetch(`/api/problems/uploadQuestionFile/${data.problemsId}`, {
    method: 'POST',
    body: formData,
  });

  const result = await res.json();
  return transformAxiosResServerRes<{
    data: string;
    message: string;
    success: boolean;
  }>(result);
}

export async function uploadMemberList(data: Upload) {
  const formData = new FormData();
  formData.append('file', data.file);
  const res = await fetch(`/api/teachers/contest/import/${data.contestId}`, {
    method: 'POST',
    body: formData,
  });

  const result = await res.json();
  return transformAxiosResServerRes<{
    data: string;
    message: string;
    success: boolean;
  }>(result);
}

export async function uploadProblemsInAssignment(data: File, assignmentId: string, level: string, duration: string, submitLimit: string) {
  const formData = new FormData();
  formData.append('file', data);
  const res = await fetch(`/api/assignments/${assignmentId}/uploadProblems?level=${level}&duration=${duration}&submitLimit=${submitLimit}`, {
    method: 'POST',
    body: formData,
  });
  const result = await res.json();
  return transformAxiosResServerRes<{
    data: string;
    message: string;
    success: boolean;
  }>(result);
}
