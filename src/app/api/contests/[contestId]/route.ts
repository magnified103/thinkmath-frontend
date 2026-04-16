import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ contestId: string }> },
) {
  const { contestId } = await params;
  try {
    const res = await axiosPrivateInstance.get(`contests/${contestId}`, {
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

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ contestId: string }> },
) {
  const { contestId } = await params;
  try {
    const res = await axiosPrivateInstance.delete(`contests/${contestId}`, {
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
