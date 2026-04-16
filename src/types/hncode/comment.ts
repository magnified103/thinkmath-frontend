export type Comment = {
  id: string;
  studentId: string;
  classId: string;
  week: number;
  month: number;
  year: number;
  content: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CommentDto = { } & Comment;

export type CreateCommentDto = {
  studentId: string;
  classId: string;
  week: number;
  month: number;
  year: number;
  content: string;
};

export type UpdateCommentDto = {
  content?: string;
};
