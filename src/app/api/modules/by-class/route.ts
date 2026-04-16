import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const classId = url.searchParams.get('classId');
    const isHidden = url.searchParams.get('isHidden') || 'false';
    const res = await axiosPrivateInstance.get(`modules/by-class/${classId}?isHidden=${isHidden}`, {
      headers: {
        'Content-Type': request.headers.get('Content-Type') || '',
      },
    });

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
