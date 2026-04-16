import { transformAxiosResServerRes } from "@/utils";

export const importMemberClass = async (classId: string, file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`/api/teachers/import?classId=${classId}`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Error importing members: ${res.statusText}`);
  }

  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
