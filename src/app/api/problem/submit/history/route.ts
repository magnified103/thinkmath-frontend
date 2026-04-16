import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const assignmentId = searchParams.get('assignmentId');
    const problemSetId = searchParams.get('problemSetId');
    const timeRange = searchParams.get('timeRange');

    if (!assignmentId || !problemSetId || !timeRange) {
      return NextResponse.json(
        { success: false, error: 'Invalid request' },
        { status: 400 },
      );
    }

    const res = await axiosPrivateInstance.get(`attempt-problem-set-submits/history?assignmentId=${assignmentId}&problemSetId=${problemSetId}&timeRange=${timeRange}`);
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
