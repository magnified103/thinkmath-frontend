import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const { searchParams } = new URL(request.url);
  const startTime = searchParams.get('startTime');

  if (!startTime) {
    return NextResponse.json({ success: false, error: 'Missing required parameters' }, { status: 400 });
  }

  try {
    const res = await axiosPrivateInstance.get(`modules/by-class-and-start-time?classId=${classId}&startTime=${startTime}`, {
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
