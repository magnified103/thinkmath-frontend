import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ submissionId: string }> }) {
  try {
    const { submissionId } = await params;
    const res = await axiosPrivateInstance.get(`teachers/force-complete/${submissionId}`, {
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
