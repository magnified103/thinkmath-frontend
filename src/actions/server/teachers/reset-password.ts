import { transformAxiosResServerRes } from "@/utils";

export const resetPassword = async (student: {
  newPassword: string;
  confirmNewPassword: string;
  studentId: string;
}) => {
  const res = await fetch(`/api/teachers/students/${student.studentId}/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      newPassword: student.newPassword,
      confirmNewPassword: student.confirmNewPassword,
    }),
  });

  const data = await res.json();
  return transformAxiosResServerRes<any>(data);
};
