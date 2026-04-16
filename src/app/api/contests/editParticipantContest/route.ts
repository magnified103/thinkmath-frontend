import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function PATCH(request: Request) {
  try {
    const url = new URL(request.url);
    const data = await request.json();
    const contestId = url.searchParams.get('id');
    const res = await axiosPrivateInstance.patch(
      `contests/${contestId}/updateContest`,
      data,
    );

    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
