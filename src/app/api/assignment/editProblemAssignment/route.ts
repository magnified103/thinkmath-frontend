import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function PATCH(request: Request) {
  try {
    const data = await request.json();
    const url = new URL(request.url);
    const assignmentId = url.searchParams.get('id');
    const res = await axiosPrivateInstance.patch(
      `assignments/${assignmentId}/update`,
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
