import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ submissionId: string }> }) {
  const { submissionId } = await params;
  try {
    const res = await axiosPrivateInstance.get(
      `attempt-problem-set-submits/swtich-tab/${submissionId}`,
    );
    return NextResponse.json({ data: res.data.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
