import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const classId = url.searchParams.get('classId');
    const res = await axiosPrivateInstance.get(`classes/members/filter?classId=${classId}&size=2000`, {
      headers: {
        'Content-Type': request.headers.get('Content-Type') || '',
      },
    });

    return NextResponse.json(res.data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
