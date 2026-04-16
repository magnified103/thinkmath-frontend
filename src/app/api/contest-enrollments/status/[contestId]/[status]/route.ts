import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ contestId: string; status: string }> }) {
  const { contestId, status } = await params;
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page');
  try {
    const res = await axiosPrivateInstance.get(`/contest-enrollments/status/${contestId}/${status}?page=${page}&size=30`, {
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
