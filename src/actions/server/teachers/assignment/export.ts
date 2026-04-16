export const exportAssignmentRank = async (assignmentId: string) => {
  try {
    const res = await fetch(`/api/teachers/assignment/${assignmentId}/export-rank`, {
      method: 'GET',
    });

    if (!res.ok) {
    // Handle error response
      const errorData = await res.json();
      throw new Error(errorData.error || 'Download failed');
    }

    return await res.blob();
  } catch (error: any) {
    console.error('Export failed:', error);
    throw error;
  }
};

export const exportAssignmentAttempted = async (assignmentId: string) => {
  try {
    const res = await fetch(`/api/teachers/assignment/${assignmentId}/export-attempts`, {
      method: 'GET',
    });

    if (!res.ok) {
      // Handle error response
      const errorData = await res.json();
      throw new Error(errorData.error || 'Download failed');
    }

    return await res.blob();
  } catch (error: any) {
    console.error('Export failed:', error);
    throw error;
  }
};
