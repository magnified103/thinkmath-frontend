import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function GET(request: Request, { params }: { params: Promise<{ lectureId: string }> }) {
  const { lectureId } = await params;
  try {
    const res = await axiosPrivateInstance.get(`lectures/${lectureId}`, {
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

export async function PATCH(request: Request, { params }: { params: Promise<{ lectureId: string }> }) {
  const { lectureId } = await params;
  const body = await request.json();
  try {
    const res = await axiosPrivateInstance.patch(`lectures/${lectureId}/update`, body, {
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

export async function DELETE(request: Request, { params }: { params: Promise<{ lectureId: string }> }) {
  const { lectureId } = await params;
  try {
    const res = await axiosPrivateInstance.delete(`lectures/${lectureId}`, {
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
