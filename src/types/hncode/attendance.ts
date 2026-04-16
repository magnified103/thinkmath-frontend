export type Attendance = {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excuse';
  note?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type AttendanceDto = { } & Attendance;

export type CreateAttendanceDto = {
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excuse';
  note?: string;
};

export type UpdateAttendanceDto = {
  status?: 'present' | 'absent' | 'late' | 'excuse';
  note?: string;
};

export type AttendanceReport = {
  studentId: string;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  excuseDays: number;
  attendanceRate: number;
};
