import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ classId: string; week: string }> }) {
  try {
    const { classId, week } = await params;
    const res = await axiosPrivateInstance.get(
      `/assignments/by-class/${classId}/week/${week}`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
