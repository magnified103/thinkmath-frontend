import { NextResponse } from 'next/server';
import { axiosPrivateInstance } from '@/services';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const res = await axiosPrivateInstance.patch(`questions/choices/${id}`, await request.json());
    return NextResponse.json({ data: res.data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
