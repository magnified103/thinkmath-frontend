import type { Assignment } from '@/types';

export const transformAssignmentToForm = (assignment: Assignment) => {
  return {
    name: assignment.name,
    openAt: new Date(assignment.openAt),
    publicTime: new Date(assignment.publicTime),
    closeAt: new Date(assignment.closeAt),
  };
};
