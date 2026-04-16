import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const assignmentId = url.searchParams.get('assignmentId');
    const problemSetId = url.searchParams.get('problemSetId');
    const userId = url.searchParams.get('userId');
    const page = url.searchParams.get('page');
    const res = await axiosPrivateInstance.get(
      `attempt-problem-set-submits/user-submissions?assignmentId=${assignmentId}&problemSetId=${problemSetId}&userId=${userId}&page=${page}&size=10`,
    );
    return NextResponse.json({ data: res.data.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
