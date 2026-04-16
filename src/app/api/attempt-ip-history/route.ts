import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const submissionId = url.searchParams.get('submissionId');
    const page = url.searchParams.get('page');
    const res = await axiosPrivateInstance.get(
      `attempt-ip-history?submissionId=${submissionId}&page=${page}&size=9`,
    );
    return NextResponse.json({ data: res.data.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
