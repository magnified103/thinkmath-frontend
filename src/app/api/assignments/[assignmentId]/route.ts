import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ assignmentId: string }> },
) {
  const { assignmentId } = await params;
  try {
    const res = await axiosPrivateInstance.delete(`assignments/${assignmentId}`, {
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
