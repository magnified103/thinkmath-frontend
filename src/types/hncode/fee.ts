export type StudentFee = {
  id: string;
  studentId: string;
  classId: string;
  month: number;
  year: number;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  paidDate?: string;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type StudentFeeDto = { } & StudentFee;

export type CreateStudentFeeDto = {
  studentId: string;
  classId: string;
  month: number;
  year: number;
  amount: number;
  status?: 'pending' | 'paid' | 'overdue';
  note?: string;
};

export type UpdateStudentFeeDto = {
  status?: 'pending' | 'paid' | 'overdue';
  paidDate?: string;
  note?: string;
};

export type FeeReport = {
  studentId: string;
  totalFees: number;
  paidFees: number;
  pendingFees: number;
  overdueFees: number;
};
