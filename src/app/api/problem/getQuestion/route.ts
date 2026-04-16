import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const submissionId = url.searchParams.get('submissionId');
    const problemSetId = url.searchParams.get('problemSetId');
    const order = url.searchParams.get('order');
    const res = await axiosPrivateInstance.get(
      `questions/details?submissionId=${submissionId}&problemSetId=${problemSetId}&order=${order}`,
    );
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
