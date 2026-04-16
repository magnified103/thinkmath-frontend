import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const classId = searchParams.get('classId');
    const contestId = searchParams.get('contestId');
    const url = `users/me/notifications?${classId ? `classId=${classId}` : ''}${contestId ? `&contestId=${contestId}` : ''}`;
    const res = await axiosPrivateInstance.get(url);

    return NextResponse.json(res.data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
