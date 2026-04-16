import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const assignmentId = url.searchParams.get('assignmentId');
    const page = url.searchParams.get('page');
    const res = await axiosPrivateInstance.get(
      `assignments/detail/rank?assignmentId=${assignmentId}&page=${page}&size=20`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
