import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const assignmentId = url.searchParams.get('assignmentId');
    const problemSetId = url.searchParams.get('problemSetId');
    const res = await axiosPrivateInstance.get(
      `attempt-problem-set-submits/getPermission/${assignmentId}/${problemSetId}`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
